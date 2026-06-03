const Input = ({label,value, type = "text", placeholder}) => {
    return <div className="input">
        <input className="input__input" type={type} placeholder={placeholder} value={value}/>

    </div> 

}

export default Input