type actionProps = {
	event_category:string,
	event_label:string
}
export const pageview = (url:string, title:string) => {
	window.gtag('config', {
		page_title: title,
		page_location: url,
	})
}

export const event = (action:actionProps, category:actionProps, label:actionProps) => {
	window.gtag('event', action, {
		event_category: category,
		event_label: label,
	})
}