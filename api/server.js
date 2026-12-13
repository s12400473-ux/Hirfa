const { readFileSync } = require("node:fs");
const path = require("node:path");
const jsonServer = require("json-server");

const server = jsonServer.create();
// حقول المعرّفات في حِرفة روابط بيانات. حذف عنصر من السلة أو المفضلة يبقى ضمن مجموعته.
const router = jsonServer.router(path.join(__dirname, "db.json"), {
  foreignKeySuffix: "_ref",
});
const accounts = JSON.parse(
  readFileSync(path.join(__dirname, "demo-accounts.json"), "utf8")
);
const port = Number(process.env.PORT || process.env.HIRFA_API_PORT || 3000);
const host = process.env.PORT ? "0.0.0.0" : "127.0.0.1";

server.use(jsonServer.defaults({ static: path.join(__dirname, "public") }));
server.use(jsonServer.bodyParser);

server.post("/login", (request, response) => {
  const { username, password } = request.body || {};
  if (typeof username !== "string" || typeof password !== "string" || !username.trim() || !password) {
    response.status(400).json({ authenticated: false, message: "اكتب اسم المستخدم وكلمة المرور." });
    return;
  }

  const account = accounts.find(
    (entry) => entry.username === username.trim() && entry.password === password
  );
  if (!account) {
    response.status(401).json({ authenticated: false, message: "اسم المستخدم أو كلمة المرور غير صحيحة." });
    return;
  }

  const { id, name } = account;
  response.json({ authenticated: true, user: { id, name, username: account.username } });
});

server.use(router);

server.listen(port, host, () => {
  console.log(`حِرفة API · http://${host}:${port}`);
});
