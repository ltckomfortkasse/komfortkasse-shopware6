import template from './sw-order-detail.html.twig';

const CUSTOM_FIELD = 'komfortkasse';
const TAB_ROUTE = 'ltc.komfortkasse.order.detail';

/**
 * Schaltflaeche "In Komfortkasse oeffnen": oeffnet die Bestellung im Haendlerbereich in einem neuen Fenster (mit Anmeldung). Sichtbar, wenn
 * die Admin-API einen Link liefert (Plugin fuer den Verkaufskanal aktiv, Bestellung gehoert zu Komfortkasse; siehe RefundLinkController).
 *
 * Reiter "Komfortkasse" mit der Karte "Zahlungen in Komfortkasse": sichtbar, wenn Komfortkasse beim Laden der Bestellung schon Zahlungsdetails
 * geschrieben hatte (wie die Karte). Bis Shopware 6.7 als sw-tabs-item im Template, ab 6.8 (mt-tabs) ueber orderDetailTabs.
 */
Shopware.Component.override('sw-order-detail', {
    template,

    inject: ['ltcKomfortkasseRefundLinkService'],

    data() {
        return {
            ltcKomfortkasseOrderLink: null,
        };
    },

    computed: {
        ltcKomfortkasseShowTab() {
            const transactions = this.order && this.order.transactions ? Array.from(this.order.transactions) : [];
            return transactions.some((t) => t.customFields && t.customFields[CUSTOM_FIELD]);
        },

        ltcKomfortkasseTabRoute() {
            return { name: TAB_ROUTE, params: { id: this.$route.params.id } };
        },

        orderDetailTabs() {
            const tabs = this.$super('orderDetailTabs');
            if (!this.ltcKomfortkasseShowTab) {
                return tabs;
            }
            const route = this.ltcKomfortkasseTabRoute;
            return [...tabs, {
                label: this.$t('ltc-komfortkasse.tab.title'),
                name: route.name,
                onClick: () => {
                    void this.$router.push(route);
                },
            }];
        },
    },

    methods: {
        createdComponent() {
            this.$super('createdComponent');
            this.ltcKomfortkasseLoadOrderLink();
        },

        ltcKomfortkasseLoadOrderLink() {
            this.ltcKomfortkasseOrderLink = null;
            const orderId = this.orderId;
            if (!orderId) {
                return;
            }
            this.ltcKomfortkasseRefundLinkService.getOrderLink(orderId).then((result) => {
                if (orderId === this.orderId) {
                    this.ltcKomfortkasseOrderLink = result && result.url ? result.url : null;
                }
            }).catch(() => {
                this.ltcKomfortkasseOrderLink = null;
            });
        },

        onLtcKomfortkasseOpenOrder() {
            window.open(this.ltcKomfortkasseOrderLink, '_blank', 'noopener');
        },
    },
});
