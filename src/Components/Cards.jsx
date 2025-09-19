const Cards = ({bgColor}) => {
return(
    <>
     <div className="flex justify-center items-center">
            <div className={`w-[390px] h-[280px] rounded-xl px-[10px] ${bgColor} flex cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl`}>
                <div className="w-[60%] h-[100%] px-[10px] flex flex-col gap-[15px]">
                    <div className="flex pt-[20px]  text-[17px] font-[500] text-amber-50 justify-between">
                        <button className="border-white border-2 px-[15px] py-[4px] rounded-md"> Task 1 </button>
                        <button className="border-white border-2 px-[15px] py-[4px] rounded-md"> Completed </button>
                    </div>

                    <div>
                        <h1 className="text-[17px] font-[600] text-amber-50"> RYPC EXPERT</h1>
                    </div>

                    <div>
                        <h1 className="text-[14px] font-[600] text-amber-50"> Lorem ipsum dolor sit amet  a iure expedita ratione reiciendis quia? Cumque, reiciendis quia? Cumque, nobis</h1>
                    </div>

                    <button className="px-[20px] py-[7px] rounded-md text-[15px] mt-[20px] bg-white w-[60%]">
                        Read More
                    </button>
                </div>

                <div className="flex justify-center items-center w-[40%] h-[100%] ">
                    <img className="w-[80%] rounded-xl" src="https://ibstudenthelp.com/wp-content/uploads/2023/01/10-min-cropped.png" />
                </div>
            </div>
        </div>
    </>
)
}
export default Cards;


//  <div className="flex justify-center items-center gap-[30px]">
//                 {/* <Cards bgColor="bg-pink-500" />
//                 <Cards bgColor="bg-blue-500" />
//                 <Cards bgColor="bg-green-500" /> */}
//             </div>