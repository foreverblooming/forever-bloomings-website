const img = document.getElementById("hopecore-cycle");

if (img) {
  const images = [
    "/index/hopecore/better.jpg",
    "/index/hopecore/alwayslovable.jpg",
    "/index/hopecore/beautifultime.jpg",
    "/index/hopecore/betteragain.jpg",
    "/index/hopecore/boringthings.jpg",
    "/index/hopecore/briefly.jpg",
    "/index/hopecore/changed.jpg",
    "/index/hopecore/congratulations.png",
    "/index/hopecore/conquerthenow.jpg",
    "/index/hopecore/denialdeniers.jpg",
    "/index/hopecore/desire.jpg",
    "/index/hopecore/doingyourbest.jpg",
    "/index/hopecore/dreams.jpg",
    "/index/hopecore/everyoneworthloving.jpg",
    "/index/hopecore/failingisbetter.jpg",
    "/index/hopecore/faith.jpg",
    "/index/hopecore/favouritedish.jpg",
    "/index/hopecore/gooddayanyway.jpg",
    "/index/hopecore/goodperson.jpg",
    "/index/hopecore/guiltanxiety.jpg",
    "/index/hopecore/headup.jpg",
    "/index/hopecore/healing.png",
    "/index/hopecore/iwon.jpg",
    "/index/hopecore/justbe.jpg",
    "/index/hopecore/lessontogrow.jpg",
    "/index/hopecore/letthingsbe.jpg",
    "/index/hopecore/letthingsgo.jpg",
    "/index/hopecore/mirror.jpg",
    "/index/hopecore/moremethaniveeverbeen.jpg",
    "/index/hopecore/norighttime.jpg",
    "/index/hopecore/outgrow.jpg",
    "/index/hopecore/paint.jpg",
    "/index/hopecore/peace.jpg",
    "/index/hopecore/raisingthebar.jpg",
    "/index/hopecore/safe.png",
    "/index/hopecore/selflove.jpg",
    "/index/hopecore/shoutout.jpg",
    "/index/hopecore/silentbattles.jpg",
    "/index/hopecore/snap-u.jpg",
    "/index/hopecore/startagain.jpg",
    "/index/hopecore/sunonmyback.jpg",
    "/index/hopecore/wantedneeded.jpg",
    "/index/hopecore/wegotforgiveness.jpg",
    "/index/hopecore/whatis.jpg",
    "/index/hopecore/windshield.jpg",
    "/index/hopecore/youareloved.png",
    "/index/hopecore/yourresponsibility.jpg",
    "/index/hopecore/allmyfriendsmakeit.jpg",
    "/index/hopecore/bethegood.jpg",
    "/index/hopecore/beyou.jpg",
    "/index/hopecore/defineyou.jpg",
    "/index/hopecore/feeldifferent.jpg",
    "/index/hopecore/feelings.jpg",
    "/index/hopecore/livewhilesurviving.jpg",
    "/index/hopecore/lovewedeserve.jpg",
    "/index/hopecore/mapreroute.jpg",
    "/index/hopecore/priorities.jpg",
    "/index/hopecore/theywillfindyou.jpg"
  ];

  let currentIndex = 0;

  img.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    img.src = images[currentIndex];
  });
}