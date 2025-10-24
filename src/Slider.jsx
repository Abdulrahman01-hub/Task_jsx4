import { useState } from "react";

function Slider() {
    const data = [
        {
            id: 1,
            title: "Summer Sale",
            desc: "Don't compromise on style! Get flat 30% off for new arrivals.",
            img: "/architect.jpg",
        },
        {
            id: 2,
            title: "Autumn Collection",
            desc: "Don't compromise on style! Get flat 30% off for new arrivals.",
            img: "/architect1.jpg",
        },
        {
            id: 3,
            title: "Loungewear Love",
            desc: "Don't compromise on style! Get flat 30% off for new arrivals.",
            img: "/architect2.jpg",
        },
    ];

    const [slide, setSlide] = useState(data[0].img);
    let index = 0;

    const nextSlide = () => {
        index++;
        if (index >= data.length) {
            index = 0;
        }
        setSlide(data[index].img);
    };

    const prevSlide = () => {
        index--;
        if (index < 0) {
            index = data.length - 1;
        }
        setSlide(data[index].img);
    };

    return (
        <div className="flex relative w-full overflow-hidden">
            <button
                className="p-[10px] absolute top-[50%] left-[40px] text-white bg-[rgba(0,0,0,0.5)]"
                onClick={prevSlide}
            >
                Prev
            </button>

            <img src={slide} className="w-full h-screen object-cover" />

            <button
                className="p-[10px] absolute top-[50%] right-[40px] text-white bg-[rgba(0,0,0,0.5)]"
                onClick={nextSlide}
            >
                Next
            </button>
        </div>
    );
}

export default Slider;
