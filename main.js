const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const DATA = [
  {
    id: 1,
    title: "Đến Sau",
    artist: "Sixkie Dawgz",
    url: "access/audios/song1.mp3",
    urlImage: "access/images/img1.jpg",
  },
  {
    id: 2,
    title: "Quyền Yếu Đuối",
    artist: "MiiNa, RIN9, DREAMeR",
    url: "access/audios/song1.mp3",
    urlImage: "access/images/img1.jpg",
  },
  {
    id: 3,
    title: "ĐA NGHI",
    artist: 'ANH TRAI "SAY HI", Negav, Hải Nam, CODYNAMVO, Dillan Hoàng Phan',
    url: "access/audios/song1.mp3",
    urlImage: "access/images/img1.jpg",
  },
  {
    id: 4,
    title: "Có Quá Trễ",
    artist: "(S)TRONG",
    url: "access/audios/song1.mp3",
    urlImage: "access/images/img1.jpg",
  },
];

class MusicPlayer {
  constructor(data, classes) {
    this.data = data;
    this.playData = [...data];
    this.currentIndex = 0;
    this.currentSong = this.playData[this.currentIndex];
    this.audio = new Audio();
    this.controlState = {
      isPlaying: false,
      isRandom: false,
      isRepeat: false,
    };
    this.classesName = {
      main: ".music-app",
      currentSong: {
        main: ".current-song",
        heading: {
          main: ".current-song__heading",
          title: ".current-song__heading h2",
          artist: ".current-song__heading p",
        },
        details: {
          main: ".current-song__details",
          cover: ".current-song__cover",
          controls: {
            main: ".current-song__controls",
            time: {
              main: ".current-song__time",
              current: ".current-song__time--current",
              duration: ".current-song__time--duration",
            },
            audio: ".current-song__audio",
            input: ".current-song__input",
            buttons: {
              main: ".current-song__buttons",
              repeat: ".current-song__buttons--repeat",
              prev: ".current-song__buttons--prev",
              play: ".current-song__buttons--play",
              pause: ".current-song__buttons--pause",
              next: ".current-song__buttons--next",
              random: ".current-song__buttons--random",
            },
          },
        },
      },
      playlist: {
        main: ".playlist",
        item: {
          main: ".playlist__item",
          cover: ".playlist__item--cover",
          info: {
            main: ".playlist__item--info",
            title: ".playlist__item--info h3",
            artist: ".playlist__item--info p",
          },
        },
      },
      ...classes,
    };
  }
  start() {
    this.updateSongState();
    this.handleEvents();
    this.renderCurrentSong();
    this.renderPlaylist();
  }
  updateSongState() {}
  renderCurrentSong() {
    const renderHeading = () => {
      const currentSongHeadingElement = $(
        `${this.classesName.currentSong.heading.main}`
      );
      currentSongHeadingElement.innerHTML = `
        <h2>${this.currentSong.title}</h2>
          <p>${this.currentSong.artist}</p>`;
    };
    const renderInputAndAudio = () => {
      const currentSongInputElement = $(
        `${this.classesName.currentSong.details.controls.input}  `
      );
      const currentSongAudioElement = $(
        `${this.classesName.currentSong.details.controls.audio}  `
      );
      currentSongAudioElement.src = this.currentSong.url;
      currentSongInputElement.value = 0;
    };
    const renderTime = () => {
      const currentSongAudioElement = $(
        `${this.classesName.currentSong.details.controls.audio}  `
      );
      const currentTimeElement = $(
        `${this.classesName.currentSong.details.controls.time.current}`
      );
      const durationTimeElement = $(
        `${this.classesName.currentSong.details.controls.time.duration}`
      );

      currentTimeElement.innerHTML = `${currentSongAudioElement.currentTime}`;
      durationTimeElement.innerHTML = `${currentSongAudioElement.duration}`;

      console.log(currentSongAudioElement.duration);
    };

    renderHeading();
    renderInputAndAudio();
    renderTime();
    renderTime();
  }
  renderPlaylist() {}
  handleEvents() {}
}

const app = new MusicPlayer(DATA, {});
app.start();
