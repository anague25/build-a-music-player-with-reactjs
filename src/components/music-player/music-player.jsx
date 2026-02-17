import styles from './music-player.module.css';
import { useAudioPlayer } from '../hooks/use-audio-player';

export function MusicPlayer() {
    const { isPlaying, currentTime, duration, play, pause, formatTime } = useAudioPlayer(
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
    );

    return (
        <section className={styles.player}>
            <div className={`${styles.art} ${isPlaying ? styles.artPlaying : ""}`} aria-hidden="true" />

            <div className={styles.content}>
                <p className={styles.kicker}>Now Playing</p>
                <h2 className={styles.title}>SoundHelix - Song 1</h2>

                <div className={styles.progressWrap}>
                    <progress
                        className={styles.progress}
                        value={Number.isFinite(currentTime) ? currentTime : 0}
                        max={duration > 0 ? duration : 1}
                    />
                    <div className={styles.timer}>
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                <button
                    type="button"
                    className={styles.primaryButton}
                    onClick={isPlaying ? pause : play}
                >
                    {isPlaying ? 'Pause' : 'Play'}
                </button>
            </div>
        </section>
    );
}
