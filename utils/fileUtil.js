const fs = require('fs');
const path = require('path');

function writeBookDetails(content) {
  const filePath = path.resolve(__dirname, 'bookDetails.txt');
  fs.writeFileSync(filePath, content, 'utf8');
  return filePath;
}

module.exports = {
  writeBookDetails,
};
