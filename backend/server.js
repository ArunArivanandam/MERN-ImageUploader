const dotenv = require("dotenv");
dotenv.config();

const app = require("./app");
const connectToMongoDB = require("./db/connectToMongoDB");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  connectToMongoDB();
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
