## Documentation

You can see below the API reference of this module.

### `fortran(input, options, callback)` <sup><small><kbd>function</kbd></small></sup>

Runs Fortran code from the Node.js side.

#### Params
- **String|Path** `input`: The Fortran code to execute, or a path to a Fortran file (generally having the `.f` extension).
- **Object** `options`: An optional object containing the following fields:

 - `output` (String): The path where the compiled executable should be stored. When provided, the executable is kept after running (by default it is deleted).
- **Function** `callback`: The callback function called with `err`, `stdout` and `stderr`.

