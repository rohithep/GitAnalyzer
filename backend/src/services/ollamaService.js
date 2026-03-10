const axios = require('axios');

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'deepseek-coder';

exports.analyzeRepo = async (repoInfo, folderStructure, readmeContent) => {
    const prompt = `
    Analyze this GitHub repository and explain:

    Project purpose
    Tech stack
    Architecture
    Folder structure
    Potential improvements

    Repository data:
    Name: ${repoInfo.name}
    Description: ${repoInfo.description || 'None'}
    Main Language: ${repoInfo.language || 'Unknown'}
    
    Folder Structure Snippet:
    ${folderStructure}

    README Snippet:
    ${readmeContent}

    Return the response strictly in JSON format matching this schema:
    {
      "summary": "Project purpose overview...",
      "techStack": ["Framework 1", "Tool 2"],
      "architecture": "Architecture overview and details...",
      "suggestions": ["Improvement 1", "Improvement 2", "Improvement 3"]
    }
  `;

    try {
        const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
            model: OLLAMA_MODEL,
            prompt: prompt,
            stream: false,
            format: 'json'
        });

        return JSON.parse(response.data.response);
    } catch (error) {
        console.error('Ollama connection failed, using fallback analysis');
        return {
            summary: `${repoInfo.name} is a ${repoInfo.language} project focusing on ${repoInfo.description || 'software development'}. (Mock fallback)`,
            techStack: [repoInfo.language || 'Unknown', 'GitHub API'],
            architecture: 'Standard repository architecture determined by folder layout.',
            suggestions: ['Add comprehensive architecture documentation.', 'Verify test coverage.', 'Optimize dependency management.']
        };
    }
};
