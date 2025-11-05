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
      isSeeking: false,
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
              repeat: ".current-song__button--repeat",
              prev: ".current-song__button--prev",
              play: ".current-song__button--play",
              pause: ".current-song__button--pause",
              next: ".current-song__button--next",
              random: ".current-song__button--random",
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
    this.elements = {};
  }
  start() {
    this.updateElements();
    this.updateSongState();
    this.handleEvents();
    this.renderSrcAudio();
    this.renderPlaylist();
  }
  updateSongState() {}
  updateElements() {
    this.elements = {
      ...this.elements,
      audioElement: $(`${this.classesName.currentSong.details.controls.audio}`),
      inputElement: $(`${this.classesName.currentSong.details.controls.input}`),
      currentTimeElement: $(
        `${this.classesName.currentSong.details.controls.time.current}`
      ),
      durationTimeElement: $(
        `${this.classesName.currentSong.details.controls.time.duration}`
      ),
      buttonsContainerElement: $(
        `${this.classesName.currentSong.details.controls.buttons.main}`
      ),
      buttonsElements: {
        play: $(
          `${this.classesName.currentSong.details.controls.buttons.play}`
        ),
        pause: $(
          `${this.classesName.currentSong.details.controls.buttons.pause}`
        ),
        next: $(
          `${this.classesName.currentSong.details.controls.buttons.next}`
        ),
        prev: $(
          `${this.classesName.currentSong.details.controls.buttons.prev}`
        ),
        random: $(
          `${this.classesName.currentSong.details.controls.buttons.random}`
        ),
        repeat: $(
          `${this.classesName.currentSong.details.controls.buttons.repeat}`
        ),
      },
    };
  }
  renderSrcAudio() {
    const { audioElement } = this.elements;
    audioElement.src = this.currentSong.url;
  }
  renderPlaylist() {}
  handleEvents() {
    const {
      audioElement,
      inputElement,
      currentTimeElement,
      durationTimeElement,
      buttonsElements,
      buttonsContainerElement,
    } = this.elements;

    const { play, pause, next, prev, random, repeat } = buttonsElements;

    // Khi load xong 1 src audio
    audioElement.onloadeddata = () => {
      const renderHeading = () => {
        const currentSongHeadingElement = $(
          `${this.classesName.currentSong.heading.main}`
        );
        currentSongHeadingElement.innerHTML = `
        <h2>${this.currentSong.title}</h2>
          <p>${this.currentSong.artist}</p>`;
      };

      const renderTimeAndInput = () => {
        const totalDuration = Math.floor(audioElement.duration);
        let minutes = Math.floor(totalDuration / 60);
        let seconds = totalDuration % 60;

        durationTimeElement.innerHTML = `${
          minutes < 10 ? "0" + minutes : minutes
        }:${seconds < 10 ? "0" + seconds : seconds}`;

        currentTimeElement.innerHTML = `00:00`;

        inputElement.value = 0;
      };

      // TODO: TEST VOLUME
      audioElement.volume = 0.5;

      renderHeading();
      renderTimeAndInput();
    };

    // Khi nhấn play
    play.onclick = () => {
      audioElement.play();
      this.controlState.isPlaying = true;
    };

    // Khi nhấn pause
    pause.onclick = () => {
      audioElement.pause();
      this.controlState.isPlaying = false;
    };

    // Khi audio đang phát
    audioElement.onplay = () => {
      buttonsContainerElement.classList.add("current-song__buttons--playing");
    };

    // Khi audio bị tạm dừng
    audioElement.onpause = () => {
      buttonsContainerElement.classList.remove(
        "current-song__buttons--playing"
      );
    };

    // Khi tiến độ bài hát thay đổi
    audioElement.ontimeupdate = () => {
      const updateTimeAndInput = () => {
        if (
          !audioElement.duration &&
          !audioElement.currentTime &&
          !this.controlState.isSeeking
        )
          return;

        const currentTime = Math.floor(audioElement.currentTime);
        let minutes = Math.floor(currentTime / 60);
        let seconds = currentTime % 60;
        currentTimeElement.innerHTML = `${
          minutes < 10 ? "0" + minutes : minutes
        }:${seconds < 10 ? "0" + seconds : seconds}`;
        inputElement.value = Math.floor(
          (currentTime / Math.floor(audioElement.duration)) * 100
        );
      };

      updateTimeAndInput();
    };

    // Khi Nhấn xuống input tua bài hát
    inputElement.onmousedown = () => {
      this.controlState.isSeeking = true;
      audioElement.pause();
    };

    // Khi Nhả chuột khỏi input tua bài hát
    inputElement.onmouseup = (e) => {
      const seekTime = (audioElement.duration / 100) * e.target.value;
      audioElement.currentTime = seekTime;
      this.controlState.isSeeking = false;
      audioElement.play();
    };
  }
}

const app = new MusicPlayer(DATA, {});
app.start();
