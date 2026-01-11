import React, { useState } from "react";
import { MaxWidthWrapper } from "../utils/MaxWidthWrapper";
import { Card } from "../utils/Card";
import { FaXTwitter } from "react-icons/fa6";
import { BubbleButton } from "../buttons/BubbleButton";
import { motion } from "framer-motion";
import { useWindowSize } from "../utils/useWindowSize";
import { CornerGrid } from "../utils/CornerGrid";
import { SectionHeading } from "../utils/SectionHeading";
import { SectionSubheading } from "../utils/SectionSubheading";
import { SectionHeadingSpacing } from "../utils/SectionHeadingSpacing";

export const Customers = () => {
  const { width } = useWindowSize();
  const [open, setOpen] = useState(false);

  const shouldCollapseColumns = width ? width <= 768 : false;

  return (
    <section id="testimonials" className="relative bg-beige bg-dot-dot1 overflow-hidden">
      <MaxWidthWrapper className="relative z-10 py-20 md:py-40">
        <SectionHeadingSpacing>
          <SectionHeading>What our clients say</SectionHeading>
          <SectionSubheading>
            Hear from brands and businesses who trust us to bring their vision to life.
          </SectionSubheading>
        </SectionHeadingSpacing>
        <motion.div
          initial={false}
          animate={open ? "open" : "closed"}
          style={{
            overflow: "hidden",
          }}
          variants={{
            open: {
              height: "fit-content",
            },
            closed: {
              height: 400,
            },
          }}
          className="relative grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {shouldCollapseColumns ? (
            <>
              <ReviewsColumn
                reviews={[...REVIEWS.left, ...REVIEWS.center, ...REVIEWS.right]}
              />
            </>
          ) : (
            <>
              <ReviewsColumn reviews={REVIEWS.left} />
              <ReviewsColumn reviews={REVIEWS.center} />
              <ReviewsColumn reviews={REVIEWS.right} />
            </>
          )}

          <motion.div
            variants={{
              open: {
                top: "100%",
              },
              closed: {
                top: "0%",
              },
            }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-b from-beige/0 to-beige"
          />
        </motion.div>
        <BubbleButton
          onClick={() => setOpen((pv) => !pv)}
          className="mx-auto mt-12"
        >
          {open ? "View less" : "View more"}
        </BubbleButton>
      </MaxWidthWrapper>
      <CornerGrid />
    </section>
  );
};

const ReviewsColumn = ({ reviews }: { reviews: typeof REVIEWS.left }) => {
  return (
    <div className="h-fit space-y-3">
      {reviews.map((r) => (
        <Card
          style={{
            padding: "20px",
            backgroundColor: "white",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
            border: "1px solid #f0f0f0"
          }}
          key={r.name}
        >
          <div className="mb-1.5 flex items-center justify-between">
            <div className="relative flex items-center gap-2 py-2 text-xs">
              <img
                src={r.src}
                alt={`Placeholder image for faux user ${r.name}`}
                className="size-8 rounded-full border border-gray-200"
              />
              <div>
                <span className="block font-medium text-black">
                  {r.name}
                </span>
                <span className="block text-gray-600">{r.handle}</span>
              </div>
            </div>

            <FaXTwitter className="text-gray-500" />
          </div>
          <p className="text-black">{r.review}</p>
        </Card>
      ))}
    </div>
  );
};

const REVIEWS = {
  left: [
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      name: "Rajesh Kumar",
      handle: "@rajeshk_tech",
      review:
        "P Cube Creatives transformed our brand identity completely. Their meme marketing strategy increased our social media engagement by 300%!",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dan",
      name: "Priya Sharma",
      handle: "@priyasharma",
      review:
        "The video production quality exceeded our expectations. Professional team with creative solutions.",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Phil",
      name: "Arjun Mehta",
      handle: "@arjun_mehta",
      review:
        "Working with P Cube was a game-changer for our startup. Their branding expertise helped us stand out in a crowded market.",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Andy",
      name: "Sneha Patel",
      handle: "@snehapatel_biz",
      review:
        "From concept to execution, the team delivered exceptional results. Our influencer campaign reached 2M+ impressions!",
    },
  ],
  center: [
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Steve",
      name: "Vikram Singh",
      handle: "@vikramsingh",
      review: "Outstanding web development work. Our site looks modern and performs flawlessly.",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Peter",
      name: "Ananya Reddy",
      handle: "@ananya.reddy",
      review:
        "The UGC content they created felt authentic and relatable. Perfect for our D2C brand launch!",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Paul",
      name: "Karthik Nair",
      handle: "@karthik_n44",
      review:
        "Their graphic design team has an incredible eye for detail. Every deliverable was pixel-perfect.",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Phil",
      name: "Meera Iyer",
      handle: "@meera_iyer",
      review:
        "P Cube understood our vision from day one. The marketing campaign drove real conversions for us.",
    },
  ],
  right: [
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jeff",
      name: "Rohan Gupta",
      handle: "@rohan_g99",
      review:
        "Best digital marketing agency we've worked with. They truly care about their clients' success.",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jess",
      name: "Divya Menon",
      handle: "@divyam",
      review:
        "The photography and videography for our product launch was stunning. Highly recommend their creative services!",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ben",
      name: "Aditya Rao",
      handle: "@aditya_rao91",
      review:
        "Their meme marketing approach is genius. Our brand went viral within weeks of launching the campaign!",
    },
    {
      src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Frank",
      name: "Kavitha Sundaram",
      handle: "@kavitha_s00",
      review:
        "Professional, creative, and results-driven. P Cube is our go-to for all things digital.",
    },
  ],
};
