import {
    INodeType,
    INodeTypeDescription,
    INodeExecutionData,
    IExecuteFunctions,
    NodeConnectionType,
} from 'n8n-workflow';

import axios from 'axios';
export class TelegramSendMessage implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Telegram Send Message',
        name: 'telegramSendMessage',
        group: ['transform'],
        version: 1,
        description: 'Send a message to a Telegram user via Flask API',
        defaults: {
            name: 'Telegram Send Message',
        },
        inputs: [NodeConnectionType.Main],
        outputs: [NodeConnectionType.Main],
        properties: [
            {
                displayName: 'Username',
                name: 'username',
                type: 'string',
                default: '',
                required: true,
                typeOptions: {
                    password: false
                }
            },
            {
                displayName: 'Message',
                name: 'message',
                type: 'string',
                default: '',
                required: true,
                typeOptions: {
                    password: false
                }
            },
            {
                displayName: 'API URL',
                name: 'apiUrl',
                type: 'string',
                default: 'http://localhost:5000/send_message/',
                required: true,
                typeOptions: {
                    password: false
                }
            },
            {
                displayName: 'Auth Token',
                name: 'zuperAuthToken',
                type: 'string',
                default: '',
                required: true,
                typeOptions: {
                    password: true
                }
            },
        ],
    };

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        const items = this.getInputData();
        const returnData: INodeExecutionData[] = [];

        for (let i = 0; i < items.length; i++) {
            const username = this.getNodeParameter('username', i) as string;
            const message = this.getNodeParameter('message', i) as string;
            const apiUrl = this.getNodeParameter('apiUrl', i) as string;
            const authToken = this.getNodeParameter('zuperAuthToken', i) as string;

            try {
                const response = await axios.post(
                    `${apiUrl}${username}`,
                    { message },
                    {
                        headers: {
                            'X-Zuper-Auth': authToken,
                        },
                    }
                );

                returnData.push({
                    json: {
                        success: true,
                        response: response.data,
                    },
                });
            } catch (error: any) {
                returnData.push({
                    json: {
                        success: false,
                        error: error?.response?.data || error.message,
                    },
                });
            }
        }

        return [returnData];
    }
}
