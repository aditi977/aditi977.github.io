import I2I from "./i2i_1.png";
import I2I2 from "./i2i_2.png";
import I2I3 from "./i2i_3.png";
import I2I4 from "./i2i_4.png";
import I2IColorization from "./colorization.png";
import I2IOtherSide from "./coloring_other_side.png";
import I2IFiguredOut from "./figured_it_out.png";
import BookOfCreativitea from "./book_of_creativitea.png";
import BookItBookstore from "./bookit_bookstore.png";
import Calcheck from "./calcheck.png";

function getInfoObject(info) {
  return {
    title: "Image to Image Translation",
    description: "",
    technicalChallenge: "",
    githubRepoLink: "",
    websiteLink: "",
    isPrivateRepo: false,
    tags: [],
    images: [],
    ...info,
  };
}

const projectInfoMap = {
  [BookItBookstore]: getInfoObject({
    title: "BookIt Bookstore",
    description:
      "Architected a production-style bookstore workflow using Vue.js, Vuelidate, Pinia, and MySQL to support cart, checkout, and order confirmation flows with predictable state transitions.",
    technicalChallenge:
      "Designed robust client-side state orchestration so cart and checkout state remained consistent across navigation and validation boundaries.",
    isPrivateRepo: true,
    tags: ["VueJS", "Vuelidate", "Pinia", "MySQL"],
    images: [BookItBookstore],
  }),
  [BookOfCreativitea]: getInfoObject({
    title: "Book of Creativitea",
    description:
      "Built a digital anthology discovery experience with HTML, CSS, jQuery, and turn.js to deliver realistic page-flip interactions and improve access to creative writing content during remote collaboration.",
    technicalChallenge:
      "Engineered responsive page-flip rendering so interactions remained smooth across viewport sizes while preserving a print-like reading experience.",
    websiteLink: "https://creativiteaant.github.io/ctvt-anthology/",
    tags: ["HTML", "CSS", "turn.js", "jQuery"],
    images: [BookOfCreativitea],
  }),
  [I2I]: getInfoObject({
    title: "Image-to-Image Translation with GANs",
    description:
      "Engineered an image-to-image translation pipeline with PyTorch and pix2pix GANs to automate grayscale-to-color transformation and evaluate model outputs across multiple sample sets.",
    technicalChallenge:
      "Optimized preprocessing and experiment iteration to stabilize training behavior and improve visual consistency of generated outputs.",
    githubRepoLink: "https://github.com/andrewaf1/cs4664-neural-style-transfer",
    websiteLink: "https://andrewfarabow.com/cs4664-neural-style-transfer/",
    tags: ["GANs", "Machine Learning", "pix2pix"],
    images: [I2I, I2I2, I2I3, I2I4, I2IColorization, I2IOtherSide, I2IFiguredOut],
  }),
  [Calcheck]: getInfoObject({
    title: "Calcheck",
    description:
      "Architected a full-stack tracking engine with JavaScript, jQuery, Node.js/Express, EJS, and MongoDB to manage asynchronous nutrition logging workflows through API-driven updates.",
    technicalChallenge:
      "Integrated external nutrition data and optimized request/response handling to reduce perceived logging latency and improve reliability of calorie lookups.",
    githubRepoLink: "https://github.com/aditi977/CalCheck-2.0",
    tags: [
      "HTML",
      "CSS",
      "jQuery",
      "MongoDB",
      "ExpressJS",
      "EJS",
      "nutritionixAPI",
    ],
    images: [Calcheck],
  }),
};

const projectImages = [BookItBookstore, BookOfCreativitea, I2I, Calcheck];
export { projectImages, projectInfoMap };
export default {};
