import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const TicketReceipt = ({ ticket, user }) => {
    if (!ticket || !ticket.event) return null;

    const { event, seatNumber, bookingDate } = ticket;
    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const bookingRef = ticket._id.substring(ticket._id.length - 8).toUpperCase();

    return (
        <div id={`ticket-receipt-${ticket._id}`} className="ticket-receipt-container">
            <div className="ticket-header">
                <div className="ticket-brand">Goticketz</div>
                <div className="booking-ref">REF: {bookingRef}</div>
            </div>

            <div className="ticket-body">
                <div className="ticket-info">
                    <div className="info-group">
                        <label>MOVIE</label>
                        <div className="info-value title">{event.title}</div>
                    </div>

                    <div className="info-row">
                        <div className="info-group">
                            <label>DATE</label>
                            <div className="info-value">{formattedDate}</div>
                        </div>
                        <div className="info-group">
                            <label>TIME</label>
                            <div className="info-value">07:00 PM</div>
                        </div>
                    </div>

                    <div className="info-row">
                        <div className="info-group">
                            <label>LOCATION</label>
                            <div className="info-value">{event.location}</div>
                        </div>
                        <div className="info-group">
                            <label>SEAT</label>
                            <div className="info-value highlight">{seatNumber}</div>
                        </div>
                    </div>

                    <div className="info-group">
                        <label>BOOKED BY</label>
                        <div className="info-value">{user?.name || 'Guest'}</div>
                    </div>
                </div>

                <div className="ticket-qrcode">
                    <QRCodeSVG
                        value={`TICKET-${ticket._id}-${seatNumber}`}
                        size={120}
                        level={"H"}
                        includeMargin={true}
                    />
                    <div className="qr-label">Scan at Entry</div>
                </div>
            </div>

            <div className="ticket-footer">
                <p>Please present this ticket at the cinema entrance. No refunds after booking.</p>
                <div className="footer-cutline"></div>
            </div>
        </div>
    );
};

export default TicketReceipt;
