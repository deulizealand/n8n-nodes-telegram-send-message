# n8n-nodes-telegram-send-message

This is an n8n community node that allows you to send messages to Telegram users via a Flask API backend.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

## Features

- Send messages to Telegram users by username
- Configurable API endpoint
- Secure authentication with custom auth token
- Error handling and response feedback

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

### Local Development

1. Clone this repository:
   ```bash
   git clone https://github.com/<your-username>/n8n-nodes-telegram-send-message.git
   cd n8n-nodes-telegram-send-message
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the node:
   ```bash
   npm run build
   ```

4. Link to n8n:
   ```bash
   npm link
   cd ~/.n8n/nodes
   npm link n8n-nodes-telegram-send-message
   ```

## Configuration

### Environment Variables

This node requires a Flask API backend to be running. Configure your environment with the following variables:

See `.env.example` for reference:

```bash
# Flask API Configuration
API_URL=http://localhost:5000/send_message/
ZUPER_AUTH_TOKEN=your-secret-auth-token-here

# Telegram Bot Configuration (for Flask backend)
TELEGRAM_BOT_TOKEN=your-telegram-bot-token
TELEGRAM_API_ID=your-telegram-api-id
TELEGRAM_API_HASH=your-telegram-api-hash
```

### Node Parameters

When using the node in n8n, you'll need to configure:

- **Username**: The Telegram username to send the message to (without @)
- **Message**: The message content to send
- **API URL**: The Flask API endpoint (default: `http://localhost:5000/send_message/`)
- **Auth Token**: Your authentication token for the Flask API (stored securely)

## Usage

1. Add the "Telegram Send Message" node to your n8n workflow
2. Configure the required parameters:
   - Enter the recipient's Telegram username
   - Type your message
   - Set the API URL (if different from default)
   - Provide your authentication token
3. Execute the workflow

The node will return:
- On success: `{ success: true, response: <API response> }`
- On error: `{ success: false, error: <error details> }`

## Backend Requirements

This node requires a Flask API with the following endpoint:

```
POST /send_message/<username>
Headers:
  X-Zuper-Auth: <your-auth-token>
Body:
  {
    "message": "Your message here"
  }
```

## Compatibility

- Requires n8n version 1.0 or above
- Node.js version 20.15 or above

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
* [n8n documentation](https://docs.n8n.io/)
* [n8n community forum](https://community.n8n.io/)

## Version History

- 0.0.1: Initial release

## License

[MIT](LICENSE.md)

## Author

**Zuper**  
Email: deulizealand@gmail.com
