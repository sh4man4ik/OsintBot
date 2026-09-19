import { Markup } from 'telegraf';
import { getText } from '../../texts/texts.js';

export async function donation(ctx) {
	const donationUrl = 'https://donate.stripe.com/eVq5kDctRewCgfsf5l0Ba00';

	await ctx.reply(
		getText('commands.donation.text', ctx),
		Markup.inlineKeyboard([Markup.button.url(getText('commands.donation.button', ctx), donationUrl)])
	);
}
