import React from "react";

import styles from "./Detailed_Project_Page.module.css";

import { ImageList, ImageListItem } from '@mui/material';

import Button from '@mui/material/Button';

const Detailed_Project_Page = ({ Cover_Image,
    title,
    coverAlt = "",
    explaination, tags,
    detail_of_the_project_url,
    details_BTN_text,
    time,
    Abstract_Images,
    embed_video,
    about_this_Project,
    abstract,
    Gallery_Images }) => {

    const openProjectLink = detail_of_the_project_url
        ? () => window.open(detail_of_the_project_url, "_blank")
        : undefined;

    const Display_Cover_Image = (
        <img
            onClick={openProjectLink}
            loading="lazy"
            src={Cover_Image}
            alt={coverAlt}
            className={openProjectLink ? styles.clickableCover : styles.staticCover}
        />
    );

    const Display_Abstract_Images = Abstract_Images.map((e, index) => {
        return <img loading="lazy" className={styles.Display_Abstract_Images} src={e} alt="" key={index} />
    })

    const renderGallery = (columns) => Gallery_Images.length > 0 && (
        <section className={styles.photo_section} aria-label="Project gallery">
            <ImageList variant="masonry" cols={columns} gap={12}>
                {Gallery_Images.map((item) => {
                    const { src, alt = "", poster } = typeof item === "string" ? { src: item } : item;
                    return (
                        <ImageListItem key={src}>
                            {poster ? (
                                <video
                                    className={styles.galleryVideo}
                                    src={src}
                                    poster={poster}
                                    aria-label={alt}
                                    controls
                                    playsInline
                                    preload="none"
                                />
                            ) : (
                                <img loading="lazy" src={src} alt={alt} />
                            )}
                        </ImageListItem>
                    );
                })}
            </ImageList>
        </section>
    );

    return (
        <div className={styles.container}>
            <div className={styles.Ncontainer}>
                <div className={styles.Cover_Section}>
                    {Display_Cover_Image}
                    <div className={styles.Cover_Description}>
                        <div className={styles.left}>
                            <h1>{title}</h1>
                            <p>{explaination}</p>
                            <div className={styles.Tag_Section}>
                                <ul>
                                    {tags.map((e) => { return (<li key={e}>{e}</li>) })}
                                </ul>
                            </div>
                        </div>
                        <div className={styles.right}>
                            {openProjectLink && <Button className={styles.details_BTN} variant="contained" onClick={openProjectLink}>
                                {details_BTN_text}
                            </Button>}
                            <p>Created in {time}<br />By Dennis Chang</p>
                        </div>
                    </div>
                </div>
                <div className={styles.Description_Section}>
                    <div className={styles.Description}>
                        {about_this_Project}
                    </div>
                    <div className={styles.Abstraction}>
                        <div className={styles.AbstractImages}>
                            {embed_video}
                            {Display_Abstract_Images}
                        </div>
                        <div className={styles.Abstract_Content}>
                            {abstract}
                        </div>
                    </div>
                </div>

                {renderGallery(3)}
            </div>

            <div className={styles.Mcontainer}>
                <div className={styles.Cover_Section}>
                    {Display_Cover_Image}
                    <div className={styles.Cover_Description}>

                        <h1>{title}</h1>
                        <p>{explaination}</p>
                        <div className={styles.Tag_Section}>
                            <ul>
                                {tags.map((e) => { return (<li key={e}>{e}</li>) })}
                            </ul>
                        </div>
                        {openProjectLink && <Button className={styles.details_BTN} variant="contained" size="small" onClick={openProjectLink}>
                            {details_BTN_text}
                        </Button>}
                        <p className={styles.CreatedTime}>Created in {time}<br />By Dennis Chang</p>
                    </div>

                </div>
                <div className={styles.Description_Section}>
                    <div className={styles.Description}>
                        {about_this_Project}
                    </div>
                    <div className={styles.Abstraction}>
                        <div className={styles.AbstractImages}>
                            {embed_video}
                            {Display_Abstract_Images}
                        </div>
                        <div className={styles.Abstract_Content}>
                            {abstract}
                        </div>
                    </div>
                </div>

                {renderGallery(2)}
            </div>
        </div >
    )

}

export default Detailed_Project_Page;