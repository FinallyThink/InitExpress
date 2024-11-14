var createError = require('http-errors'); // 引入 http-errors 模块用于创建错误对象
var express = require('express'); // 引入 Express 框架
var path = require('path'); // 引入 path 模块，用于处理文件和目录路径
var cookieParser = require('cookie-parser'); // 引入 cookie-parser 中间件，用于解析请求中的 Cookie
var logger = require('morgan'); // 引入 morgan 中间件，用于记录 HTTP 请求日志
var ejs = require('ejs'); // 引入 ejs 模板引擎
const os = require('os'); // 引入 os 模块
var indexRouter = require('./routes/index'); // 引入自定义的路由模块
var app = express(); // 创建一个 Express 应用实例

// 视图引擎设置
app.set('views', path.join(__dirname, 'views')); // 设置视图文件夹路径
app.engine('html', ejs.__express); // 使用 ejs 模板引擎来渲染 .html 文件
app.set('view engine', 'html'); // 设置默认视图引擎为 .html

// 使用中间件
app.use(logger('dev')); // 使用 morgan 记录请求日志，开发模式下输出详细信息
app.use(express.json()); // 解析 JSON 请求体
app.use(express.urlencoded({ extended: false })); // 解析 URL 编码的请求体，extended: false 表示使用 querystring 模块解析
app.use(cookieParser()); // 解析请求中的 Cookie
app.use(express.static(path.join(__dirname, 'public'))); // 设置静态文件目录，提供如 CSS、JavaScript 等资源

// 路由配置
app.use('/', indexRouter); // 使用 indexRouter 处理根路径 ('/') 的请求

// 捕获 404 并转发到错误处理程序
app.use(function(req, res, next) {
  next(createError(404)); // 创建一个 404 错误并传递到后续的错误处理中间件
});

// 设置应用程序端口并监听
const PORT = process.env.PORT || 80;

// 获取本机的局域网 IP 地址
function getLocalIP() {
  const networkInterfaces = os.networkInterfaces();
  for (const interfaceName in networkInterfaces) {
    for (const iface of networkInterfaces[interfaceName]) {
      // 过滤掉非局域网地址
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address; // 返回第一个找到的非内部 IPv4 地址
      }
    }
  }
  return '127.0.0.1'; // 如果没有找到局域网 IP，返回 localhost
}

// 获取本机的局域网 IP
const localIP = getLocalIP();

// 启动服务器并打印监听的端口和局域网 IP
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://${localIP}:${PORT}`);
});

// 错误处理程序
app.use(function(err, req, res, next) {
  // 设置本地变量，只在开发环境中提供详细的错误信息
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // 渲染错误页面
  res.status(err.status || 500);
  res.render('error');
});

// 处理所有 HTTP 请求的方法，主要是针对 OPTIONS 请求
app.all('*', function(req, res, next) {
  if (req.method.toLowerCase() === 'options') {
    res.sendStatus(200); // 对 OPTIONS 请求快速结束，返回 200 状态码，解决跨域预检请求问题
  } else {
    next(); // 继续处理其他请求
  }
});

module.exports = app; // 导出 app 以便在其他模块中使用
