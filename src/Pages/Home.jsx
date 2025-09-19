import Cards from "../Components/cards";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane,faPlane } from '@fortawesome/free-solid-svg-icons';

const Home = () => {
    return (
        <>
           <div style={{ fontFamily: "'Montserrat', sans-serif" }} className="relative max-w-full z-0 h-[80vh] ">
            <div className="w-[95%] h-[100%] m-auto">
                 <img className="h-[100%] w-[100%] rounded-xl" src="https://images6.alphacoders.com/353/353818.jpg" />
                 <div className="absolute top-20 md:left-50 flex flex-col justify-center pl-[30px] pr-[20px]">
                     <h1 className="lg:text-[60px] text-[30px] font-[600] md:text-[40px] sm:text-[30px] sm:w-[400px] lg:w-[570px] leading-[1.2] text-white">Explore the sights of the Azores</h1>
                     <p className="text-white pt-[10px] w-[70%] text-[11px] lg:text-[15px] font-[600] md:text-[15px]">A place where nature and adventure unite</p>
                     <button className="w-[120px] text-[14px] md:text-[16px] md:w-[180px] mt-[20px] h-[35px] font-[500] rounded-md bg-amber-50">Book now</button>
                 </div>
            </div>
           </div>

          
          <div style={{ fontFamily: "'Montserrat', sans-serif" }} className="max-w-full mt-[5%]">
            <div className="w-[95%] h-[100%] m-auto  flex flex-col justify-center items-center pb-[20px]">
                <h1 className="text-[25px] font-[500] pt-[20px]">Top values for you</h1>
                <p className="text-[14px]">try variety of benefits when using our services</p>
                <div className="w-[100%] flex flex-col lg:flex-row justify-center items-center gap-[25px] text-center pt-[40px]">
                    <div className="w-[70%] lg:w-[300px] px-[10px] py-[20px]">
                        <FontAwesomeIcon className="bg-gray-200 p-[15px] rounded-4xl" icon={faPaperPlane } />
                        <h2 className="font-[600] pt-[5px] pb-[5px]">Airport pickup</h2>
                        <p className="text-[14px]">we provide escert from the Airport to the hotel</p>
                    </div>

                    <div className="w-[70%] lg:w-[300px] px-[10px] py-[20px]">
                        <FontAwesomeIcon className="bg-gray-200 p-[15px] rounded-4xl" icon={faPlane}/>
                        <h2 className="font-[600] pt-[5px] pb-[5px]">Easy Booking</h2>
                        <p className="text-[14px]">we provide escert from the Airport to the hotel</p>
                    </div>

                    <div className="w-[70%] lg:w-[300px] px-[10px] py-[20px]">
                        <FontAwesomeIcon className="bg-gray-200 p-[15px] rounded-4xl" icon={faPaperPlane } />
                        <h2 className="font-[600] pt-[5px] pb-[5px]">Best Tour Guide</h2>
                        <p className="text-[14px]">we provide escert from the Airport to the hotel</p>
                    </div>

                </div>
            </div>
          </div>

         
         <div className="h-[100vh]">

         </div>


        </>
    )
}
export default Home;