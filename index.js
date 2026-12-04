'use strict';
require('./store').start().then(() => {
    require('./server');
}).catch(e => {
    console.error('تعذر الاتصال بقاعدة البيانات: ' + e.message);
    process.exit(1);
});
