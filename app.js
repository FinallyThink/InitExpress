var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var ejs = require('ejs');
var FS = require('fs');
var https = require('https');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var article = require('./routes/article');
var api = require('./routes/publicApi');
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.engine('html',ejs.__express);
app.set('view engine', 'html');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/article',article);
app.use('/publicApi',api);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});
process.env.PORT = 3000;
// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

app.all("*",function(req,res,next){
  if (req.method.toLowerCase() == 'options')
      res.send(500);  //让options尝试请求快速结束
  else
      next();
})

const https_option = {
  key: FS.readFileSync('./2_eastgm.com.key'),
  cert:  FS.readFileSync('./1_eastgm.com_bundle.crt'),
}
const SSL_PORT = 443;
const httpsServer = https.createServer(https_option, app);
httpsServer.listen(SSL_PORT, () => {
  console.log(`HTTPS Server is running on: https://localhost:${SSL_PORT}`);
});
module.exports = app;
