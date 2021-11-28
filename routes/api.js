var express = require('express');
var router = express.Router();

/* post users listing. */
router.post('/', function(req,res,next){
    res.json({
      abc:123
    })
})

module.exports = router;
