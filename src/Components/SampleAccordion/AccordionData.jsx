import React from "react";
import MainComp from "./MainComp";


const accordionData = [
    {
      id: 1,
      question: "1. What services do you offer at your eye hospital?",
      answer:
        "We offer a wide range of eye care services including routine eye check-ups, cataract surgery, LASIK and laser vision correction, glaucoma treatment, diabetic eye care, pediatric ophthalmology, and treatment for retinal disorders.",
    },
    {
      id: 2,
      question: "2. How often should I get my eyes checked?",
      answer:
        "It is recommended to get your eyes examined at least once every 1-2 years. However, if you have diabetes, high blood pressure, wear glasses or contact lenses, or are over 40 years old, more frequent check-ups may be necessary.",
    },
    {
      id: 3,
      question: "3. What are the signs that I need to visit an eye specialist?",
      answer:
        "Common signs include blurred or double vision, eye pain or redness, frequent headaches, sensitivity to light, difficulty seeing at night, or sudden loss of vision. If you experience any of these symptoms, consult an eye doctor immediately.",
    },
    {
      id: 4,
      question: "4. Is LASIK surgery safe and who is eligible for it?",
      answer:
        "Yes, LASIK is a safe and effective procedure for most people with nearsightedness, farsightedness, or astigmatism. A thorough eye examination is required to determine eligibility, and patients must be over 18, have stable vision, and no underlying eye diseases.",
    },
    {
      id: 5,
      question: "5. Do you accept insurance or offer cashless treatments?",
      answer:
        "Yes, LASIK is a safe and effective procedure for most people with nearsightedness, farsightedness, or astigmatism. A thorough eye examination is required to determine eligibility, and patients must be over 18, have stable vision, and no underlying eye diseases.",
    },
  ];

const AccordionData = () => {
  return(
    <div>
      <MainComp items={accordionData}/>
    </div>
  )
};

export default AccordionData;
