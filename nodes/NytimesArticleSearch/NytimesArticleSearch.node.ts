import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { storiesDescription } from './resources/stories';

export class NytimesArticleSearch implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Nytimes Article Search',
		name: 'N8nDevNytimesArticleSearch',
		icon: { light: 'file:./nytimes-article-search.png', dark: 'file:./nytimes-article-search.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'With the Article Search API, you can search New York Times articles from Sept. 18, 1851 to today, retrieving headlines, abstracts, lead paragraphs, links to associated multimedia and other article ..',
		defaults: { name: 'Nytimes Article Search' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevNytimesArticleSearchApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Stories",
					"value": "Stories",
					"description": ""
				}
			],
			"default": ""
		},
		...storiesDescription
		],
	};
}
