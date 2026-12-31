import motorCloseup from "../Images/Project8/MotorCloseup.webp";
import benchClip1 from "../Images/Project8/BenchClip1.mp4";
import benchPoster1 from "../Images/Project8/BenchClip1.webp";
import benchClip2 from "../Images/Project8/BenchClip2.mp4";
import benchPoster2 from "../Images/Project8/BenchClip2.webp";
import benchClip3 from "../Images/Project8/BenchClip3.mp4";
import benchPoster3 from "../Images/Project8/BenchClip3.webp";
import benchClip4 from "../Images/Project8/BenchClip4.mp4";
import benchPoster4 from "../Images/Project8/BenchClip4.webp";
import benchClip5 from "../Images/Project8/BenchClip5.mp4";
import benchPoster5 from "../Images/Project8/BenchClip5.webp";

export const Project8 = {
  id: "foc1",
  title: "FOC BLDC Motor Driver",
  content: (
    <p>
      I designed the PCB and built a three-phase brushless DC motor driver
      around the DRV8305 for field-oriented control.
    </p>
  ),
  thumbnail: motorCloseup,
  tags: ["#PowerElectronics", "#PCBDesign", "#MotorControl"],
  explaination: "An independent hardware project in field-oriented control",
  time: "2020–2022",
  Cover: motorCloseup,
  coverAlt: "Close-up of the BLDC motor in a purple bench mount",
  about_this_Project: (
    <div>
      <h2>What I built</h2>
      <p>
        I designed the PCB and built a three-phase brushless DC motor driver
        around the DRV8305. My goal was a high-current power stage that could
        support field-oriented control (FOC), which regulates motor current
        relative to the rotor's magnetic field.
      </p>
      <h2>Gate drive and current feedback</h2>
      <p>
        The Eagle design shows high-side and low-side gate connections for
        each of the three phases, along with three current-sense outputs.
        The gate connections let the DRV8305 switch the external power
        transistors, and the sense outputs provide the feedback a controller
        needs to regulate motor current.
      </p>
      <h2>Bench testing</h2>
      <p>
        Later bench notes report that earlier driver boards ran and describe
        noisy or jittery operation, weak FOC response, and controller resets
        across those boards. The notes group several prototypes together, so
        they leave the behavior of this PCB revision unverified.
      </p>
    </div>
  ),
  Abstract_Images: [],
  Gallery_Images: [
    { src: motorCloseup, alt: "Close-up of the BLDC motor in a purple bench mount" },
    { src: benchClip1, poster: benchPoster1, alt: "Motor driver bench video 1" },
    { src: benchClip2, poster: benchPoster2, alt: "Motor driver bench video 2" },
    { src: benchClip3, poster: benchPoster3, alt: "Motor driver bench video 3" },
    { src: benchClip4, poster: benchPoster4, alt: "Motor driver bench video 4" },
    { src: benchClip5, poster: benchPoster5, alt: "Motor driver bench video 5" },
  ],
};
