import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// The browser cannot write files on your computer, so the dev server does it.
// The registration form sends a POST to /api/register, and this plugin
// appends the data to registrations.txt in the project folder.
function saveRegistrations(): Plugin {
  return {
    name: 'save-registrations',
    configureServer(server) {
      server.middlewares.use('/api/register', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end()
          return
        }

        let body = ''
        req.on('data', (chunk) => { body += chunk })
        req.on('end', () => {
          try {
            const data = JSON.parse(body)
            const entry =
              `---- Registration (${new Date().toLocaleString()}) ----\n` +
              `Name: ${data.name}\n` +
              `Email: ${data.email}\n` +
              `Age: ${data.age}\n` +
              `Phone: ${data.phone}\n` +
              `Gender: ${data.gender}\n` +
              `Country: ${data.country}\n` +
              `Agreed to terms: ${data.agreeToTerms ? 'Yes' : 'No'}\n\n`

            fs.appendFileSync(path.resolve(__dirname, 'registrations.txt'), entry)
            res.statusCode = 200
            res.end('Saved')
          } catch {
            res.statusCode = 400
            res.end('Invalid data')
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), saveRegistrations()],
})
