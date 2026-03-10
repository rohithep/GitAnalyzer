const axios = require('axios');

const getRepoDetails = (url) => {
    const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
    if (!match) throw new Error('Invalid GitHub URL');
    return { owner: match[1], repo: match[2].replace(/\.git$/, '') };
};

exports.getRepoInfo = async (repoUrl) => {
    const { owner, repo } = getRepoDetails(repoUrl);
    const response = await axios.get(`https://api.github.com/repos/${owner}/${repo}`, {
        headers: process.env.GITHUB_TOKEN ? { 'Authorization': `token ${process.env.GITHUB_TOKEN}` } : {}
    });

    return {
        name: response.data.name,
        description: response.data.description,
        stars: response.data.stargazers_count,
        forks: response.data.forks_count,
        language: response.data.language,
        topics: response.data.topics,
        owner: owner
    };
};

exports.getFolderStructure = async (repoUrl) => {
    const { owner, repo } = getRepoDetails(repoUrl);
    const response = await axios.get(`https://api.github.com/repos/${owner}/${repo}/git/trees/main?recursive=1`, {
        headers: process.env.GITHUB_TOKEN ? { 'Authorization': `token ${process.env.GITHUB_TOKEN}` } : {}
    }).catch(async () => {
        // Try 'master' if 'main' fails
        return await axios.get(`https://api.github.com/repos/${owner}/${repo}/git/trees/master?recursive=1`, {
            headers: process.env.GITHUB_TOKEN ? { 'Authorization': `token ${process.env.GITHUB_TOKEN}` } : {}
        });
    });

    // Filter and limit
    const paths = response.data.tree
        .filter(item => !item.path.includes('node_modules') && !item.path.startsWith('.'))
        .slice(0, 50)
        .map(item => item.path);

    // Convert flat paths to ASCII tree
    if (!paths.length) return "No files found";

    const tree = { name: repo, children: {} };

    paths.forEach(path => {
        const parts = path.split('/');
        let current = tree;
        parts.forEach((part, i) => {
            if (!current.children[part]) {
                current.children[part] = { name: part, children: {} };
            }
            current = current.children[part];
        });
    });

    const buildTreeString = (node, prefix = "", isLast = true) => {
        let result = "";
        if (node.name !== repo) {
            result += prefix + (isLast ? "└── " : "├── ") + node.name + (Object.keys(node.children).length ? "/" : "") + "\n";
            prefix += isLast ? "    " : "│   ";
        } else {
            result += repo + "/\n";
        }

        const children = Object.values(node.children);
        children.forEach((child, index) => {
            result += buildTreeString(child, prefix, index === children.length - 1);
        });

        return result;
    };

    return buildTreeString(tree).trim();
};

exports.getReadmeContent = async (repoUrl) => {
    const { owner, repo } = getRepoDetails(repoUrl);
    try {
        const response = await axios.get(`https://api.github.com/repos/${owner}/${repo}/readme`, {
            headers: {
                ...(process.env.GITHUB_TOKEN ? { 'Authorization': `token ${process.env.GITHUB_TOKEN}` } : {}),
                'Accept': 'application/vnd.github.v3.raw'
            }
        });
        return response.data.slice(0, 3000);
    } catch (err) {
        console.error(`Failed to fetch README for ${repoUrl}:`, err.message);
        return "No README content found.";
    }
};
