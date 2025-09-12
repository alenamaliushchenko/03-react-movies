import css from './Loader.module.css';

function Loader() {
    return (
        <div className={css.loader}>
            <p className={css.text}>Loading movies, please wait...</p>
        </div>
    )
}
export default Loader;