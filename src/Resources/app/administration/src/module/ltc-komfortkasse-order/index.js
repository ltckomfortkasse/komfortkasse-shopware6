import './page/ltc-komfortkasse-order-detail';

/**
 * Reiter "Komfortkasse" in der Bestellansicht, wie bei PayPal, Klarna und Saferpay: eine weitere Unterseite der Bestellung, die die Karte
 * "Zahlungen in Komfortkasse" zeigt. Das Modul selbst hat keine eigenen Seiten und keinen Menueeintrag.
 */
Shopware.Module.register('ltc-komfortkasse-order', {
    type: 'plugin',
    name: 'LtcKomfortkasse',
    title: 'ltc-komfortkasse.tab.title',
    description: 'ltc-komfortkasse.tab.title',
    version: '1.0.0',
    targetVersion: '1.0.0',

    routeMiddleware(next, currentRoute) {
        if (currentRoute.name === 'sw.order.detail' && !currentRoute.children.some((r) => r.name === 'ltc.komfortkasse.order.detail')) {
            currentRoute.children.push({
                name: 'ltc.komfortkasse.order.detail',
                path: '/sw/order/detail/:id/komfortkasse',
                component: 'ltc-komfortkasse-order-detail',
                isChildren: true,
                meta: {
                    parentPath: 'sw.order.index',
                    privilege: 'order.viewer',
                },
            });
        }
        next(currentRoute);
    },
});
