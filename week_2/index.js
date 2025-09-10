// Promise
const myPromise = new Promise((resolve, reject) => {
    if(a<50){
        reject('Promise rejected');
    }else {
        resolve('Promise resolved successfully');

    }
});

myPromise.then((message) => {
    console.log(message);
}, (error) => {
    console.log(error);
});

myAsyncFunction(30)