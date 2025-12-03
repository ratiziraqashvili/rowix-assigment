import { Container } from "./components/container";
import Up from "./assets/Up.svg";
import firstPerson from "./assets/firstPerson.svg";
import secondPerson from "./assets/secondPerson.svg";
import { Testimonial } from "./components/testimonial";
import ThirdPerson from "./assets/ThirdPerson.svg";
import FourthPerson from "./assets/fourthPerson.svg";

const testimonialsData = [
  {
    heading: "NexGen turned our business around!",
    description: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
    photo: firstPerson,
    fullName: "Sarah Thompson",
    position: "CEO of BlueBloom"
  },
  {
    heading: "NexGen turned our business around!",
    description: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
    photo: secondPerson,
    fullName: "Wade Warren",
    position: "Art Director"
  },
  {
    heading: "Working with NexGen was a pleasure.",
    description: "Their web design team created a stunning website that perfectly captured our brand's essence. The feedback from our customers has been overwhelmingly positive.",
    photo: ThirdPerson,
    fullName: "Lisa Williams",
    position: "CEO Of HealthTech"
  },
  {
    heading: "NexGen's web design team brought our vision to life.",
    description: "Their responsive design ensures our website looks stunning on all devices, contributing to increased user engagement.",
    photo: FourthPerson,
    fullName: "Jennifer Lee",
    position: "COO of Foodie Haven"
  }
];

export const Testimonials = () => {
  return (
    <Container>
      <div id="blogs" className="flex justify-between p-[50px] bg-[#1a1a1a] rounded-[16px]">
        <h1 className="uppercase text-[#f9efec] text-[48px] font-medium">
          testimonials
        </h1>
        <div className="flex items-center gap-[10px] cursor-pointer">
          <img src={Up} />
          <span className="font-[Roboto_Mono] text-[20px] font-medium uppercase text-[#b3b3b2]">
            all testimonials
          </span>
        </div>
      </div>
      <div className="grid grid-rows lg:grid-cols-4 gap-[20px]">
        {testimonialsData.map((testimonial, index) => (
          <Testimonial
            key={index}
            heading={testimonial.heading}
            description={testimonial.description}
            photo={testimonial.photo}
            fullName={testimonial.fullName}
            position={testimonial.position}
          />
        ))}
      </div>
    </Container>
  );
};