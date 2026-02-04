class Helper {
     //This is necessary for determinig if it is a build or a dev app
     static isDev() {
         // process.mainModule is deprecated, use require.main instead
         return (require.main && require.main.filename.indexOf('app.asar') === -1);
     }
 }

 module.exports = Helper;