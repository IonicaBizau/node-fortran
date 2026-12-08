"use strict";

const prgmInstalled = require("prgm-installed")
    , spawn = require("spawno")
    , OArgv = require("oargv")
    , Path = require("path")
    ;

function getExe(cb) {
    prgmInstalled("fort77",  installed => {
        if (installed) { return cb(null, "fort77"); }
        prgmInstalled("gfortran",  installed => {
            if (installed) { return cb(null, "gfortran"); }
            cb(new Error("Couldn't find the Fortran compiler executable in the PATH. Please install fort77 or gfortran."));
        });
    });
}

function checkBin(callback) {
    prgmInstalled("fort77",  callback);
}

function Compile(input, output, callback) {

    if (typeof output === "function") {
        callback = output;
        output = null;
    }

    getExe((err, exe) => {
        if (err) { return callback(err); }

        if (output) {
            output = Path.resolve(output);
        } else {
            output = Path.resolve(Path.basename(input, Path.extname(input)));
        }

        // Windows executables need the .exe extension
        if (process.platform === "win32" && !/\.exe$/i.test(output)) {
            output += ".exe";
        }

        let args = {
                _: input,
                o: output
            }
          ;

        spawn(exe, OArgv(args), (err, stdout, stderr) => {

            if (/^Cannot open/.test(stderr)) {
                err = new Error(stderr);
                stderr = "";
            }

            if (stderr || err) {
                return callback(stderr || err);
            }

            callback(null, output);
        });
    });
}

module.exports = Compile;
