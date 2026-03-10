const newman = require('newman');
// require('dotenv').config();

newman.run({
    // collection:`api key `
    collection:require('./Collection/collection.json'),
    reporters: 'htmlextra',
    iterationCount: 1,
    reporter: {
        htmlextra: {
            export: './Reports/report.html', //if not specified the file will be written to  'newman/'
        }
    }
}, function(err){
    if(err){ throw err;}
    console.log('collection run complete!');
})