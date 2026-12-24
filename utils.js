export function debounce(callback, delay) {

    let timer;

    return function() {

        clearTimeout(timer);

        timer = setTimeout(() => {
            callback();
        }, delay);
    };
}

export function throttle(callback,delay){
    let lastExecution = 0;
    return function(){
        const currTime = Date.now();
        if((currTime-lastExecution)>=delay){
            callback();
           lastExecution = currTime;
        }
    }
}