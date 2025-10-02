// Product image sets
const productImages = {
  jack: [
    "/images/jackswing/A5E.png",
    "/images/jackswing/A6FE.png",
    "/images/jackswing/F5.png",
    "/images/jackswing/card1.jpg",
    "/images/jackswing/card7.jpg",
    "/images/jackswing/card10.png"
  ],
  ume: [
    "/images/UME/bcimage.jfif.jpg",
    "/images/UME/bfimage.jfif.jpg",
    "/images/UME/fwseriesimg.jfif.jpg",
  ],
  finishing: [
    "/images/finishingEquipment/Stain-Removing-Machine.jpg",
    "/images/finishingEquipment/Vacuum-Ironing-Table.jpg",
    "/images/finishingEquipment/PortableSteamBoiler.jpg"
  ],
  servo: [
    "/images/ServoIndustrial/Servo1PhaseStabiliser.png",
    "/images/ServoIndustrial/Servo3PhaseStabiliser.png",
    "/images/ServoIndustrial/ServoStabilisers.png"
  ]
};

// Track current index for each product
const currentIndex = { jack: 0, ume: 0, finishing: 0, servo: 0 };

function showImage(product) {
  const imgElement = document.getElementById(product + "Image");
  imgElement.src = productImages[product][currentIndex[product]];
}

function prevImage(product) {
  currentIndex[product] = (currentIndex[product] - 1 + productImages[product].length) % productImages[product].length;
  showImage(product);
}

function nextImage(product) {
  currentIndex[product] = (currentIndex[product] + 1) % productImages[product].length;
  showImage(product);
}
