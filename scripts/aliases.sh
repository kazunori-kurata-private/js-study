alias dnode='docker run --rm -v $(pwd):/app -w /app -p 3000:3000 node:24-alpine node'
alias dnpm='docker run --rm -v $(pwd):/app -w /app -p 3000:3000 node:24-alpine npm'
alias dnpx='docker run --rm -v $(pwd):/app -w /app -p 3000:3000 node:24-alpine npx'
