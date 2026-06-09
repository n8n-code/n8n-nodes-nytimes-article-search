import type { INodeProperties } from 'n8n-workflow';

export const storiesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					]
				}
			},
			"options": [
				{
					"name": "GET Articlesearch Json",
					"value": "GET Articlesearch Json",
					"action": "Article Search",
					"description": "Article Search requests use the following URI structure:\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/articlesearch.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /articlesearch.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "Search query term. Search is performed on the article body, headline and byline.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Fq",
			"name": "fq",
			"description": "\"Filtered search query using standard Lucene syntax. \n\nThe filter query can be specified with or without a limiting field: label. \n\nSee Filtering Your Search for more information about filtering.\"\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fq",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Begin Date",
			"name": "begin_date",
			"description": "\"Format: YYYYMMDD \n\nRestricts responses to results with publication dates of the date specified or later.\"\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "begin_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "end_date",
			"description": "\"Format: YYYYMMDD \n\nRestricts responses to results with publication dates of the date specified or earlier.\"\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "\"By default, search results are sorted by their relevance to the query term (q). Use the sort parameter to sort by pub_date.\"\n",
			"default": "newest",
			"type": "options",
			"options": [
				{
					"name": "Newest",
					"value": "newest"
				},
				{
					"name": "Oldest",
					"value": "oldest"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Fl",
			"name": "fl",
			"description": "\"Comma-delimited list of fields (no limit)\n\n  Limits the fields returned in your search results. By default (unless you include an fl list in your request), the following fields are returned: \n  \n  web_url\n  \n  snippet\n  \n  lead_paragraph\n  \n  abstract\n  \n  print_page\n  \n  blog\n  \n  source\n  \n  multimedia\n  \n  headline\n  \n  keywords\n  \n  pub_date\n  \n  document_type\n  \n  news_desk\n  \n  byline\n  \n  type_of_material\n  \n  _id\n  \n  word_count\"\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Hl",
			"name": "hl",
			"description": "Enables highlighting in search results. When set to true, the query term (q) is highlighted in the headline and lead_paragraph fields.\n\nNote: If highlighting is enabled, snippet will be returned even if it is not specified in your fl list.\"\n",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "hl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "\"The value of page corresponds to a set of 10 results (it does not indicate the starting number of the result set). For example, page=0 corresponds to records 0-9. To return records 10-19, set page to 1, not 10.\"\n",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Facet Field",
			"name": "facet_field",
			"description": "Comma-delimited list of facets\n\nSpecifies the sets of facet values to include in the facets array at the end of response, which collects the facet values from all the search results. By default no facet fields will be returned. Below is the list of valid facets:\n\nsection_name\n\ndocument_type\n\ntype_of_material\n\nsource\n\nday_of_week\n\nTo learn more about using facets, see Using Facets.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "facet_field",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Facet Filter",
			"name": "facet_filter",
			"description": "When set to true, facet counts will respect any applied filters (fq, date range, etc.) in addition to the main query term. To filter facet counts, specifying at least one facet_field is required. To learn more about using facets, see Using Facets.\n",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "facet_filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apikey (query: api-key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api-key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stories"
					],
					"operation": [
						"GET Articlesearch Json"
					]
				}
			}
		},
];
