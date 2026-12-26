import React from "react";

const DEFAULT_DENTAL_BRACES = {
  heading:
    "Get Your Teeth Straight with Dental Braces in Kolkata at Mission Smile",
  firstBand: {
    imageSide: "right",
    blocks: [
      {
        heading: "What Are Dental Braces?",
        paragraphs: [
          "Dental braces are orthodontic devices designed to correct misaligned teeth and improve overall dental health. These devices work by applying gentle, consistent pressure over time to shift teeth into their proper positions. Whether you are dealing with crowded teeth, gaps, or bite issues, braces are an effective solution to achieve a perfect smile. At Mission Smile, we offer expert care from AIIMS braces specialists in Kolkata, ensuring optimal results for our patients.",
        ],
      },
      {
        heading: "Benefits of Dental Braces in Kolkata",
        paragraphs: [
          "Investing in dental braces offers more than just aesthetic improvements. Correctly aligned teeth make brushing and flossing more effective, reducing the risk of cavities and gum disease. A straight, beautiful smile can significantly boost your self-esteem. Additionally, braces align your teeth and jaws, improving functionality and clarity of speech. Correcting misaligned teeth early can also prevent costly dental treatments in the future. By choosing Mission Smile, you're entrusting your care to some of the best braces specialists in Kolkata, who tailor treatment plans to meet your specific needs.",
        ],
      },
    ],
    image: {
      src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Orthodontics-Treatment-in-Kolkata.webp",
      alt: "Dentist checking dental braces during orthodontic consultation",
    },
  },
  bands: [
    {
      id: "how-braces-work",
      imageSide: "left",
      align: "top",
      heading: "How Do Dental Braces Work?",
      paragraphs: [
        "Braces function by applying continuous, gentle pressure to the teeth, gradually moving them into the desired position. The system includes brackets that are attached to each tooth and serve as anchors for the braces. Archwires connect the brackets and provide the force to align the teeth, while elastic bands are used in some cases to adjust jaw alignment. Regular adjustments are performed by our dental braces orthodontist in Kolkata to ensure optimal progress throughout the treatment.",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/braces-dental-clinic-kolkata.jpg",
        alt: "Family consulting with orthodontist at Mission Smile Dental Centre",
      },
    },
    {
      id: "types-of-braces",
      imageSide: "right",
      align: "top",
      heading: "Types of Dental Braces",
      paragraphs: [
        "At Mission Smile, we provide a variety of braces to suit your preferences and dental requirements. Metal braces are traditional and durable, making them highly effective for complex cases. Ceramic braces are less noticeable than metal braces and blend with your natural teeth color. Lingual braces, placed on the inner side of the teeth, are completely invisible. Clear aligners offer a modern and discreet alternative to traditional braces, providing comfort and flexibility. Our experienced braces specialists in Kolkata will guide you through the selection process to ensure you choose the best option for your smile goals.",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Screenshot_2.webp",
        alt: "Close-up smile showing orthodontic brackets and wires",
      },
    },
    {
      id: "who-can-benefit",
      imageSide: "left",
      align: "top",
      heading: "Who Can Benefit from Teeth Braces?",
      paragraphs: [
        "Braces are suitable for individuals of all ages, from children to adults. They are particularly beneficial for people with crooked or crowded teeth, those with noticeable gaps between their teeth, and individuals with overbites, underbites, or crossbites. Anyone seeking to enhance their smile for aesthetic or functional reasons can benefit from braces. Consult with the best braces doctors in Kolkata at Mission Smile to determine if braces are the right solution for you.",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/dental-braces-clinic-in-kolkata.jpg",
        alt: "Orthodontist examining a patient's teeth during braces checkup",
      },
    },
    {
      id: "caring-for-braces",
      imageSide: "right",
      align: "top",
      heading: "Caring for Your Braces",
      paragraphs: [
        "Proper care is essential to ensure the success of your orthodontic treatment. Maintaining oral hygiene by brushing after every meal and flossing daily helps prevent plaque buildup around the brackets. Avoiding hard and sticky foods minimizes the risk of damaging your braces. Routine visits to our dental braces fixing doctors in Kolkata are crucial for timely adjustments and monitoring. If you play sports, protect your braces with a custom-fitted mouthguard to prevent damage.",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Screenshot_3.webp",
        alt: "Dental specialist adjusting orthodontic braces on a smiling patient",
      },
    },
    {
      id: "is-braces-right",
      imageSide: "left",
      align: "top",
      heading: "Is Dental Braces Right for You?",
      paragraphs: [
        "Dental braces are ideal for anyone seeking to correct misaligned teeth and improve oral health. During your initial consultation, our dental braces provider in Kolkata will assess your dental condition and discuss your goals. With our expert guidance, you can make an informed decision about your treatment.",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/dental-clinic-braces.jpg",
        alt: "Patient smiling beside dental aligner and jaw models at Mission Smile",
      },
    },
    {
      id: "cost-of-braces",
      imageSide: "right",
      align: "top",
      heading: "Cost of Dental Braces in Kolkata",
      paragraphs: [
        "The dental braces cost in Kolkata depends on the type of braces and the complexity of the treatment. At Mission Smile, we provide competitive pricing for all types of braces, including flexible payment options tailored to your budget. Our expert team offers personalized consultations to ensure you receive a detailed cost breakdown. We prioritize transparency, so the teeth braces cost in Kolkata comes with no hidden fees or surprises. For reliable information on braces cost in Kolkata, trust Mission Smile to deliver quality care at affordable prices.",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/dental-clinic-for-braces-in-kolkata.jpg",
        alt: "Orthodontist reviewing braces treatment plan with a patient",
      },
    },
  ],
};

function BandTextColumn({ band, isFirst = false }) {
  const isTop = band.align === "top";

  return (
    <div
      className={`flex flex-col px-6 py-8 sm:px-10 lg:col-span-6 ${
        isTop ? "justify-start lg:pt-12 lg:pb-10" : "justify-center lg:py-10"
      } ${band.imageSide === "right" ? "lg:pr-10" : "lg:pl-10"}`}
    >
      {isFirst && band.blocks ? (
        <div className="space-y-6">
          {band.blocks.map((block) => (
            <div key={block.heading}>
              <h3 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-[22px]">
                {block.heading}
              </h3>
              <div className="mt-2.5 space-y-2.5 text-[13.5px] leading-relaxed text-gray-800">
                {block.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <h3 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-[22px]">
            {band.heading}
          </h3>
          <div className="mt-2.5 space-y-2.5 text-[13.5px] leading-relaxed text-gray-800">
            {band.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function DentalBracesKolkataInfoSection({
  data = DEFAULT_DENTAL_BRACES,
}) {
  const firstImageEl = (
    <div className="lg:col-span-6">
      <img
        src={data.firstBand.image.src}
        alt={data.firstBand.image.alt}
        loading="lazy"
        className="block h-full min-h-[300px] w-full object-cover"
      />
    </div>
  );

  const firstTextEl = <BandTextColumn band={data.firstBand} isFirst />;

  return (
    <section className="w-full bg-white">
      {/* Centered Heading */}
      <div className="px-6 pt-14 pb-8 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.heading}
          </h2>
        </div>
      </div>

      {/* Alternating Image/Text Bands */}
      <div className="flex flex-col gap-1">
        <div className="grid w-full grid-cols-1 items-start lg:grid-cols-12">
          {data.firstBand.imageSide === "left" ? (
            <>
              {firstImageEl}
              {firstTextEl}
            </>
          ) : (
            <>
              {firstTextEl}
              {firstImageEl}
            </>
          )}
        </div>

        {data.bands.map((band) => {
          const imageEl = (
            <div className="lg:col-span-6">
              <img
                src={band.image.src}
                alt={band.image.alt}
                loading="lazy"
                className="block h-full min-h-[300px] w-full object-cover"
              />
            </div>
          );

          const textEl = <BandTextColumn band={band} />;

          return (
            <div
              key={band.id}
              className={`grid w-full grid-cols-1 lg:grid-cols-12 ${
                band.align === "top" ? "items-start" : ""
              }`}
            >
              {band.imageSide === "left" ? (
                <>
                  {imageEl}
                  {textEl}
                </>
              ) : (
                <>
                  {textEl}
                  {imageEl}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
