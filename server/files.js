// system modules
var http = require("http"); // http server
var fs = require("fs"); // readfile
var url = require("url"); // get parametro

// user modules
var GLOBAL_CBZ = require("./cbz");
var GLOBAL_CBR = require("./cbr");

const _TV = "N:\\_TRALHAS_VARIAS\\"; // tralhasvarias.blogspot.com
const _BDPT = "P:\\_Arca_BD_Portugal\\"; // www.bdportugal.info
const _APR = "P:\\_Arca_APR\\"; // www.bdportugal.info
const _TOCHA = "P:\\_Arca_Gandaresa\\"; // arca da Tocha
const _BD = "C:\\David\\BD\\"; // a minha bd

function peek2(path) {
  // read 2 bytes - para testar PK (zip) ou "Ra" (Rar)
  var result = "";

  if (fs.existsSync(path)) {
    var fd = fs.openSync(path, "r");
    // console.log("file descriptor: ", fd);
    var buffer = Buffer.alloc(10);
    fs.readSync(fd, buffer, 0, 2, 0, function (err, num) {
      // console.log( "buffer1: " + buffer.toString('utf8', 0, num) );

      if (fd >= 0)
        // senão fica o ficheiro aberto // no readFile não é preciso fechar
        fs.close(fd, function () {
          console.log("Error in peek2: " + err);
        });
    });
    // console.log( "buffer2: ", buffer.toString('utf8') );
  }

  result = buffer.toString("utf8");
  result = result.charAt(0) + result.charAt(1);

  // console.log( 'peek2: ' + result );

  return result;
}

//-----------------------------------------------------------------------------

function get_date() {
  var today = new Date();
  var year = today.getFullYear();
  var month = today.getMonth() + 1;
  var day = today.getDate();
  var hour = today.getHours();
  var min = today.getMinutes();
  var sec = today.getSeconds();

  if (today.getMonth() + 1 < 10) month = "0" + month;
  if (today.getDate() + 1 < 10) day = "0" + day;
  if (today.getHours() + 1 < 10) hour = "0" + hour;
  if (today.getMinutes() + 1 < 10) min = "0" + min;
  if (today.getSeconds() + 1 < 10) sec = "0" + sec;

  var res = day + "-" + month + "-" + year + " " + hour + ":" + min + ":" + sec;

  return res;
}

//-----------------------------------------------------------------------------

http
  .createServer(async function (req, res) {
    var pathname;
    var npagina = 1;
    var fit = 1;
    var base64;
    var ext;
    var nimagens;
    var ix;
    var url_parts;
    var query;
    var arca, arca_path;
    var pdf, jpg;
    var ext_error = false;
    var ip;

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    console.log("");
    //--- new connections ---
    console.log("");
    console.log("At " + get_date());
    // ip = req.ip
    // console.log( 'From: ' + ip )
    ip = req.connection.remoteAddress;
    if (ip == "::ffff:5.249.93.21")
      console.log("From: " + ip + " (bazar0.com)");
    else if (ip == "::ffff:84.134.185.216")
      console.log("From: " + ip + " (Tralhas Varias)");
    else if (ip == "::ffff:87.189.236.32")
      console.log("From: " + ip + " (Tralhas Varias)");
    else console.log("From: " + ip);
    // ip = req.header('x-forwarded-for') || req.connection.remoteAddress;
    // console.log( 'From: ' + ip )

    url_parts = url.parse(req.url, true);
    query = url_parts.query;

    arca = query.section; // $_GET["arca"]
    if (arca == undefined) arca = "BDPT";
    if (arca == "TV") arca_path = _TV;
    else if (arca == "BDPT") arca_path = _BDPT;
    else if (arca == "APR") arca_path = _APR;
    else if (arca == "TOCHA") arca_path = _TOCHA;
    else if (arca == "BD") arca_path = _BD;

    // avoid hackers
    pathname = query.path || ""; // $_GET["img"]
    if (pathname === "" || pathname.includes("..")) {
      console.log("Error in index.js: pathname = " + pathname);
      pathname = "zarsoft.gif";
    }
    pathname = arca_path + pathname;

    npagina = query.page; // $_GET["pag"]
    if (npagina == undefined) npagina = 1;

    fit = query.fit; // $_GET["fit"]
    if (fit == undefined) fit = 1;

    console.log("in index.js arca = " + arca);
    console.log("in index.js pathname = " + pathname);
    console.log("in index.js npagina = " + npagina);
    console.log("in index.js fit = " + fit);

    fit = parseInt(fit);

    if (!fs.existsSync(pathname)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=UTF-8" });
      res.write("File not found: " + pathname);
    } else if (npagina != undefined) {
      // check file extension
      ix = pathname.lastIndexOf(".");
      ext = pathname.substring(ix);
      ext = ext.toUpperCase();

      if (ext == ".CBZ") {
        if (peek2(pathname) != "PK") ext_error = true;
        else {
          base64 = GLOBAL_CBZ.read_cbz(pathname, npagina);
          nimagens = GLOBAL_CBZ.NIMAGENS;
        }
      } else if (ext == ".CBR") {
        if (peek2(pathname) != "Ra") ext_error = true;
        else {
          base64 = await GLOBAL_CBR.read_cbr(pathname, npagina);
          nimagens = GLOBAL_CBR.NIMAGENS;
        }
      } else if (ext == ".PDF") {
        nimagens = 1;
        pdf = fs.readFileSync(pathname);
        res.writeHead(200, { "Content-Type": "application/pdf" });
        res.write(pdf);
      } else if (
        ext == ".JPG" ||
        ext == ".JPEG" ||
        ext == ".PNG" ||
        ext == ".GIF" ||
        ext == ".ICO"
      ) {
        nimagens = 1;
        let img = fs.readFileSync(pathname);
        base64 = img.toString("base64");
      }

      if (ext_error) {
        res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });
        res.write(
          "<center> <FONT color=red><h1> Error: Invalid file extension! <br> Contact administrator! </h1></FONT>",
        );
        console.log(
          "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        );
        console.log(
          "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx Error: Invalid file extension! " +
            pathname,
        );
        console.log(
          "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        );
      } else if (
        ext == ".CBZ" ||
        ext == ".CBR" ||
        ext == ".JPG" ||
        ext == ".JPEG" ||
        ext == ".PNG" ||
        ext == ".GIF" ||
        ext == ".ICO"
      ) {
        const result = {
          pathname: pathname,
          ext: ext,
          npagina: npagina,
          nimagens: nimagens,
          base64: base64,
        };
        //res.writeHead( 200, { 'Content-Type': 'text/html; charset=UTF-8', 'Content-Security-Policy': 'upgrade-insecure-requests' } );
        res.writeHead(200, {
          "Content-Type": "text/html; charset=UTF-8",
          "upgrade-insecure-requests": "0",
        });
        // res.writeHead( 200, { '<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">' } );
        // res.write( '<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">' ); // tem que estar no header
        res.write(JSON.stringify(result, null, 2));
      } else // Invalid file type
      {
        res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });
        res.write(
          "<center> <FONT color=red><h2> Invalid file type! </h2></FONT>",
        );
      }
    } // if ok to print

    res.end();

    // console.log( '' );
    // console.log( 'in index.js pathname = ' + pathname );
    // console.log( 'in index.js npagina = ' + npagina );
    // console.log( 'in index.js fit = ' + fit );
    // console.log( '' );
  })
  .listen(2003);

console.log("Server running at http://127.0.0.1:2003/");
console.log("Internet access at http://bazar0.com:2003/");
