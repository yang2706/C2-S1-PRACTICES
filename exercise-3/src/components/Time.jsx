function Time() {
    let date = new Date().toLocaleTimeString() + ""
   
  
    
    return (
        <h2>
            <p>{date}</p>
        </h2>

    );
}




export default Time;