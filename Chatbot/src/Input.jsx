
function Input({inputData , handleInputChange ,handleSubmit}){
    
    return(
        <div className="input-container">
            <input type="text" value={inputData} 
     onChange={handleInputChange}  
    onKeyDown={(e)=>{
    if(e.key === "Enter" && !e.shiftKey){
        handleSubmit();
    }
  }}/>
            <button onClick={handleSubmit}>Send</button>
        </div>
    )
}
export default Input

