import { _decorator, Component, log, VideoPlayer, Node, find } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('VideoController')
export class VideoController extends Component {

    @property(VideoPlayer)
    videoPlayer: VideoPlayer | null = null;

    start () {
        let canvas = find('Canvas');
        if (canvas) {
            console.log("canvas");
            canvas.on(Node.EventType.TOUCH_START, this.playVideo, this);
        }
    }

    playVideo () {
        this.videoPlayer.play();
        console.log("played");
    }
}
