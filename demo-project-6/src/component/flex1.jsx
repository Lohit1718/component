import logo from'../assets/image/logo.jpeg'
    
function Flex1(){
    return(
    <div className="first">
        <div className="b1">
            <div className="b2">
                <img src={logo} />
            </div>
            <div className="b3">kans Resto</div>
            <div className="b4">
             <input type="text" class="search" placeholder="Find food or beverages" />
                
            </div>
        </div>
    </div>
    )
}
export default Flex1