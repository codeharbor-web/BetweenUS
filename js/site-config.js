/**
 * BETWEEN US — Central Corporate Configuration
 *
 * IMPORTANT: No company email addresses, phone numbers, or street addresses
 * have been invented. Once official verified corporate contact addresses are
 * approved, update the fields below in this single file and every inquiry
 * link across the entire website will automatically route to them.
 */
window.BETWEEN_US_CONFIG = {
  brandName: 'Between Us',
  brandTagline: 'Intimate Apparel & Atelier',
  divisions: {
    atelier: {
      name: 'Between Us Atelier',
      subtitle: 'Bespoke Lingerie & Private Commissions',
      email: '' // Replace with verified official Atelier email when approved
    },
    wholesale: {
      name: 'Between Us Wholesale',
      subtitle: 'Ready-to-Wear Collections & International Partnerships',
      email: '' // Replace with verified official Wholesale email when approved
    }
  },
  corporate: {
    generalEmail: '', // Replace with verified general corporate email when approved
    headquartersNote: 'International Design & Commercial Coordination — Official office address to be published upon confirmation.',
    inquiryStatusNotice: 'Official corporate email routing is configured centrally in js/site-config.js. Until verified company email addresses are entered, inquiry buttons open a pre-structured email draft in your mail client ready for direct dispatch.'
  },

  /**
   * Constructs a functional RFC 6068 mailto: URI for bespoke, wholesale, or general inquiries.
   */
  buildInquiryHref: function (options) {
    var division = (options && options.division) || 'general';
    var recipient = '';
    if (division === 'atelier') {
      recipient = this.divisions.atelier.email || this.corporate.generalEmail || '';
    } else if (division === 'wholesale') {
      recipient = this.divisions.wholesale.email || this.corporate.generalEmail || '';
    } else {
      recipient = this.corporate.generalEmail || '';
    }

    var subject = (options && options.subject) || 'Between Us — Corporate Inquiry';
    var body = (options && options.body) || '';
    var params = [];
    if (subject) params.push('subject=' + encodeURIComponent(subject));
    if (body) params.push('body=' + encodeURIComponent(body));
    return 'mailto:' + recipient + (params.length ? '?' + params.join('&') : '');
  }
};
