# 1.6.0
- initial version for Shopware 6, based on v1.5.11

# 1.6.1
- bugfix for error 'Failed to start the session because headers have already been sent'

# 1.6.2
- performance improvements (fewer API calls)

# 1.6.3
- Shopware 6.5 compatibility

# 1.6.4
- only notify Komfortkasse on new orders and on relevant changes (amount, order state, order number) instead of on every write
- notify Komfortkasse when a document is created, so invoice numbers arrive without waiting for the next full read
- fewer database queries when many orders are written at once

# 1.7.0
- requires Shopware 6.7
- button 'Create refund' in the order detail of the administration: opens the Komfortkasse page to create a refund for the order (only if refunds are enabled for the shop in Komfortkasse)

# 1.7.1
- button 'Open in Komfortkasse' in the order detail of the administration: opens the order in the Komfortkasse merchant area (for all orders, if the plugin is active for the sales channel)

# 1.7.2
- button 'Open in Komfortkasse': the link also contains the order id, so the right order opens if a merchant has the same order number in several shops

# 1.7.3
- Komfortkasse logo as icon in the buttons 'Open in Komfortkasse' and 'Create refund'

# 1.7.4
- new card 'Payments in Komfortkasse' in the order detail of the administration: payments, total, amount still open, reminder fees, time of the last update (only if Komfortkasse has transferred payment details)
- button 'Create refund' moved into this card, shown only if a payment is assigned

# 1.7.5
- card 'Payments in Komfortkasse': executed refunds as negative rows with their type; the total is the sum of all rows

# 1.7.6
- card 'Payments in Komfortkasse': refunds not yet executed appear as rows without a date, marked as not yet executed, and count towards the total

# 1.7.7
- card 'Payments in Komfortkasse': shows the current data of the order, also while the order is being edited, and reloads it when the Komfortkasse window opened by 'Create refund' is closed or when the user returns to the administration tab (Komfortkasse writes a new refund immediately)

# 1.7.8
- card 'Payments in Komfortkasse' moved from the tab 'General' into its own tab 'Komfortkasse' in the order detail of the administration (shown if Komfortkasse has transferred payment details)
- new-order notification to Komfortkasse no longer follows redirects

# 1.7.9
- button 'Open in Komfortkasse': shown only for orders with a payment method that Komfortkasse processes for the shop, or with payment details from Komfortkasse (Komfortkasse writes its payment methods into the plugin configuration; until then the button is shown for all orders as before)
