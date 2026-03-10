const githubService = require('../services/githubService');
const ollamaService = require('../services/ollamaService');

exports.analyzeRepository = async (req, res) => {
    const { repoUrl } = req.body;

    if (!repoUrl) {
        return res.status(400).json({ error: 'Repository URL is required' });
    }

    try {
        console.log(`Analyzing repository: ${repoUrl}`);

        // 1. Fetch metadata from GitHub
        const repoInfo = await githubService.getRepoInfo(repoUrl);
        const folderStructure = await githubService.getFolderStructure(repoUrl);

        // 2. Fetch README contents for deeper context
        const readmeContent = await githubService.getReadmeContent(repoUrl);

        // 3. Perform AI Analysis using Ollama
        const analysis = await ollamaService.analyzeRepo(repoInfo, folderStructure, readmeContent);

        res.json({
            repoInfo,
            folderStructure,
            ...analysis
        });
    } catch (error) {
        console.error('Analysis error:', error);
        res.status(500).json({
            error: 'Failed to analyze repository',
            details: error.message
        });
    }
};
