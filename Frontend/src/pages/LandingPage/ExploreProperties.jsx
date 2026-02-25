import React from 'react';
import AllPropCardContainer from '../../components/Cards/AllPropertiescards/AllPropCardContainer';
import { MoveDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ExploreProperties = () => {
    const navigate = useNavigate();

    return (
        <section className=" py-20 px-4 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Explore Properties</h2>
                    <div className="w-24 h-1 bg-blue-500 mx-auto mb-6"></div>
                </div>
                <AllPropCardContainer limit={2}/>
                
                <div className="flex justify-center w-full">
                    <button
                        className='flex items-center gap-1 border-2 border-black px-4 py-2 rounded-full bg-white hover:bg-blue-600 hover:text-white transition-colors duration-200 cursor-pointer font-semibold mt-6 shadow-sm'
                        onClick={() => navigate('/properties')}
                    >
                        <span>See More</span>
                        <MoveDown size={18}/>
                    </button>
                </div>
            </div>

        </section>
       
    );
};

export default ExploreProperties;