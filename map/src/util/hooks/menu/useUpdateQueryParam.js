import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { createUrlParams } from '../../Utils';

export function useUpdateQueryParam() {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const updateQueryParam = ({ key, value, removeKeys = [], expectedLocation = undefined, replace = true }) => {
        if (expectedLocation && expectedLocation !== location.pathname) {
            return;
        }
        const next = new URLSearchParams(searchParams);
        if (value === null || value === undefined) {
            next.delete(key);
        } else {
            next.set(key, value);
        }
        removeKeys.forEach((k) => next.delete(k));

        const params = {};
        next.forEach((value, key) => {
            params[key] = value;
        });
        const nextStr = createUrlParams(params);
        const hash = window.location.hash || location.hash || '';
        navigate(
            {
                pathname: location.pathname,
                search: nextStr,
                hash,
            },
            { replace, preventScrollReset: true }
        );
    };

    return { updateQueryParam, searchParams };
}
