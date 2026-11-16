import template from './ltc-komfortkasse-order-detail.html.twig';

/**
 * Inhalt des Reiters "Komfortkasse": die Karte "Zahlungen in Komfortkasse" zur Bestellung der Detailseite. Die Bestellansicht reicht ihren
 * Zustand (Bearbeiten, Speichern) als Attribute an jede Unterseite weiter; die Karte braucht davon nichts.
 */
Shopware.Component.register('ltc-komfortkasse-order-detail', {
    template,

    inheritAttrs: false,

    props: {
        isLoading: {
            type: Boolean,
            required: false,
            default: false,
        },
    },

    computed: {
        order() {
            return Shopware.Store.get('swOrderDetail').order;
        },
    },
});
