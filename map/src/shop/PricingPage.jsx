import { Box, CircularProgress, Link, Typography } from '@mui/material';
import HeaderMenu from '../frame/components/header/HeaderMenu';
import React, { Suspense, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import ProductCard from './products/ProductCard';
import styles from './shop.module.css';
import { useTranslation, Trans } from 'react-i18next';
import {
    purchase,
    PRODUCT_ID_MAPS_PLUS,
    PRODUCT_ID_PRO,
    PRODUCT_ID_START,
    PRODUCT_ID_XV,
    PURCHASE_TYPE_ONE_TIME,
} from './products/ProductManager';
import EmptyLoginDialog from '../login/dialogs/EmptyLoginDialog';
import { GlobalConfirmationDialog } from '../dialogs/GlobalConfirmationDialog';
import { priceKey, updatePrices } from '../login/fs/FastSpringHelper';
import { getAccountInfo } from '../manager/LoginManager';
import {
    isIdenticalPurchase,
    PURCHASE_PLATFORM_FASTSPRING,
    PURCHASE_RENEWING_STATES,
} from '../login/purchases/PurchaseManager';
import LoginContext from '../context/LoginContext';
import StickyBarPricingPage from './StickyBarPricingPage';
import StickyBarPaywall from './StickyBarPaywall';
import { PRICING_SOURCE_MAPS_PLUS, PRICING_SOURCE_PRO } from '../manager/GlobalManager';

const FeaturesTable = React.lazy(() => import('./features/FeaturesTable'));

const PAYWALL_PRODUCT_BY_SOURCE = new Map([
    [PRICING_SOURCE_PRO, PRODUCT_ID_PRO],
    [PRICING_SOURCE_MAPS_PLUS, PRODUCT_ID_MAPS_PLUS],
]);

export default function PricingPage() {
    const ltx = useContext(LoginContext);

    const { t } = useTranslation();

    const location = useLocation();
    const [searchParams] = useSearchParams();

    const [selectedProductType, setSelectedProductType] = useState('');
    const [purchasePriceMap, setPurchasePriceMap] = useState([]);
    const [currentPurchases, setCurrentPurchases] = useState(null);
    const [purchasesLoginUser, setPurchasesLoginUser] = useState(undefined);

    const [useTestMode, setUseTestMode] = useState(false);
    const [selectedCardId, setSelectedCardId] = useState(null);
    const [show, setShow] = useState(false);
    const [priceError, setPriceError] = useState(false);
    const [updateCardPrices, setUpdateCardPrices] = useState(false);
    const [stickyVisible, setStickyVisible] = useState(false);

    const cardBoxRef = useRef(null);
    const scrollContainerRef = useRef(null);

    const paywallProductId = PAYWALL_PRODUCT_BY_SOURCE.get(searchParams.get('source'));
    const paywallFeatureId = location.hash?.slice(1) || null;

    function scrollToTop() {
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const clickHandler = (event) => {
        if (event.detail % 3 === 0) {
            setUseTestMode(!useTestMode);
        }
    };

    useEffect(() => {
        let active = true;
        const isActive = () => active;
        const loadPrices = () =>
            updatePrices(setPurchasePriceMap, useTestMode, isActive).then((loaded) => {
                if (active && !loaded) {
                    setShow(false);
                    setPriceError(true);
                }
            });
        setPriceError(false);
        if (ltx.isLoggedIn()) {
            getAccountInfo(ltx.setAccountInfo).then((info) => {
                if (!active) {
                    return;
                }
                const subscriptions = info?.subscriptions && JSON.parse(info.subscriptions);
                const inAppPurchases = info?.inAppPurchases && JSON.parse(info.inAppPurchases);
                setCurrentPurchases({ subscriptions, inAppPurchases, loginUser: ltx.loginUser });
                loadPrices();
            });
        } else {
            setCurrentPurchases({ subscriptions: [], inAppPurchases: [], loginUser: ltx.loginUser });
            loadPrices();
        }

        return () => {
            active = false;
        };
    }, [useTestMode, ltx.loginUser]);

    useEffect(() => {
        if (!show || !cardBoxRef.current) {
            return;
        }
        const observer = new IntersectionObserver(([entry]) => setStickyVisible(!entry.isIntersecting), {
            threshold: 0,
        });
        observer.observe(cardBoxRef.current);
        return () => observer.disconnect();
    }, [show]);

    useEffect(() => {
        if (purchasePriceMap && Object.keys(purchasePriceMap).length > 0 && currentPurchases) {
            const allPurchases = [
                ...(currentPurchases.subscriptions || []),
                ...(currentPurchases.inAppPurchases || []),
            ];

            Object.keys(purchase).forEach((type) => {
                purchase[type].forEach((item) => {
                    const info = purchasePriceMap[priceKey(item.id, type)];
                    if (info) {
                        item.oldPrice = info.oldPrice;
                        item.newPrice = info.newPrice;
                        item.oldPriceDisplay = info.oldPriceDisplay;
                        item.display = info.display;
                        item.show = !allPurchases.find((p) => {
                            p.type = p.type ?? PURCHASE_TYPE_ONE_TIME;
                            const isRenewingOnWeb =
                                p.platform === PURCHASE_PLATFORM_FASTSPRING &&
                                PURCHASE_RENEWING_STATES.includes(p.state);

                            return (
                                isIdenticalPurchase(p, item.name, type) &&
                                (type === PURCHASE_TYPE_ONE_TIME || isRenewingOnWeb)
                            );
                        });
                    }
                });
            });
            setPurchasesLoginUser(currentPurchases.loginUser);
            setShow(true);
            setUpdateCardPrices(true);
        }
    }, [purchasePriceMap]);

    return (
        <Box>
            <HeaderMenu />
            {paywallProductId ? (
                <StickyBarPaywall
                    key={paywallProductId}
                    visible={stickyVisible}
                    testMode={useTestMode}
                    updateCardPrices={updateCardPrices}
                    setUpdateCardPrices={setUpdateCardPrices}
                    productId={paywallProductId}
                    featureId={paywallFeatureId}
                    onSeeAllPlans={scrollToTop}
                />
            ) : (
                <StickyBarPricingPage
                    visible={stickyVisible}
                    testMode={useTestMode}
                    updateCardPrices={updateCardPrices}
                    setUpdateCardPrices={setUpdateCardPrices}
                />
            )}
            <Box ref={scrollContainerRef} sx={{ overflowY: 'auto', maxHeight: `100%` }}>
                <Box className={styles.pricingBox}>
                    <Typography className={styles.pricingTitle} onClick={clickHandler}>
                        {`${t('web:label_pricing')}${useTestMode ? ' TEST MODE' : ''}`}
                    </Typography>
                    <Typography className={styles.pricingDesc}>
                        {t('web:subtitle_choose_your_ideal_osmand_plan')}
                    </Typography>
                    {!show && priceError && (
                        <Typography className={styles.pricingDesc}>{t('web:pricing_load_error')}</Typography>
                    )}
                    {!show && !priceError && <CircularProgress />}
                    {show && (
                        <Box ref={cardBoxRef} className={styles.productCardBox}>
                            {[PRODUCT_ID_START, PRODUCT_ID_MAPS_PLUS, PRODUCT_ID_PRO, PRODUCT_ID_XV].map((id) => (
                                <ProductCard
                                    key={id}
                                    productId={id}
                                    type={selectedProductType[id] || ''}
                                    setType={(type) => {
                                        setSelectedProductType({ [id]: type });
                                        setSelectedCardId(id);
                                    }}
                                    testMode={useTestMode}
                                    isSelected={selectedCardId === id}
                                    setSelectedCardId={setSelectedCardId}
                                    updateCardPrices={updateCardPrices}
                                    setUpdateCardPrices={setUpdateCardPrices}
                                    purchasesReady={purchasesLoginUser === ltx.loginUser}
                                />
                            ))}
                        </Box>
                    )}
                    <Typography className={styles.pricingDesc}>
                        <Trans
                            i18nKey="web:notice_fastspring_purchase_info"
                            components={{ portalLink: <Link href="https://osmand.onfastspring.com/account" /> }}
                        />
                    </Typography>
                    <Suspense fallback={<CircularProgress />}>
                        <FeaturesTable />
                    </Suspense>
                    <Typography className={styles.pricingTrademark}>{t('web:notice_garmin_trademark')}</Typography>
                </Box>
            </Box>
            <EmptyLoginDialog />
            <GlobalConfirmationDialog />
        </Box>
    );
}
