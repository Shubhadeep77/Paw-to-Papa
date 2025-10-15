
import React from 'react';

const FirstAidGuide: React.FC = () => {
  const sections = [
    {
      title: 'Approaching an Injured Dog',
      icon: 'fa-person-walking-arrow-right',
      points: [
        'Approach slowly and calmly. Avoid direct eye contact.',
        'Speak in a soft, reassuring voice.',
        'Watch for signs of aggression or fear (growling, bared teeth). Do not approach if the dog seems aggressive.',
        'If possible, offer food or water to build trust.',
      ],
    },
    {
      title: 'Handling Bleeding',
      icon: 'fa-band-aid',
      points: [
        'Apply firm, direct pressure to the wound with a clean cloth or bandage.',
        'If an object is in the wound, do not remove it. Apply pressure around it.',
        'Elevate the injured limb if possible.',
        'Do not use a tourniquet unless the bleeding is life-threatening and you are trained.',
      ],
    },
    {
      title: 'Signs of Dehydration or Heatstroke',
      icon: 'fa-sun',
      points: [
        'Symptoms: Excessive panting, drooling, lethargy, bright red gums, vomiting.',
        'Move the dog to a cool, shaded area immediately.',
        'Offer small amounts of cool (not cold) water.',
        'Apply cool, wet cloths to the paw pads, groin, and neck.',
      ],
    },
     {
      title: 'Emergency Contacts',
      icon: 'fa-phone-volume',
      points: [
        'Keep a list of local vets and animal shelters.',
        'Contact your local Animal Welfare Board or NGO for assistance.',
        'If you find an injured animal, the priority is to get it to a vet as soon as possible.',
      ],
    },
  ];

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-xl">
      <div className="text-center mb-8">
        <i className="fa-solid fa-book-medical text-orange-500 text-5xl mb-3"></i>
        <h2 className="text-3xl font-bold text-gray-800">Stray Dog First Aid</h2>
        <p className="text-gray-500 mt-2">Basic guidance for emergency situations. Always prioritize professional veterinary care.</p>
      </div>
      <div className="space-y-6">
        {sections.map(section => (
          <div key={section.title} className="bg-orange-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-orange-800 mb-3 flex items-center">
              <i className={`fa-solid ${section.icon} mr-3`}></i>
              {section.title}
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {section.points.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FirstAidGuide;
