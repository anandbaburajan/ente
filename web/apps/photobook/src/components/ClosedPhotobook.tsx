import styles from "./ClosedPhotobook.module.css";

interface ClosedPhotobookProps {
    src: string;
    alt: string;
    softcover?: boolean;
    spineTitle?: string;
    loading?: "eager" | "lazy";
}

export default function ClosedPhotobook({
    src,
    alt,
    softcover,
    spineTitle,
    loading,
}: ClosedPhotobookProps) {
    return (
        <div className={styles.book} data-softcover={softcover || undefined}>
            <div className={styles.back} />
            <div className={styles.pages} />
            <div className={styles.spine}>
                {spineTitle && <span>{spineTitle}</span>}
            </div>
            <div className={styles.front}>
                <img src={src} alt={alt} loading={loading} />
            </div>
        </div>
    );
}
