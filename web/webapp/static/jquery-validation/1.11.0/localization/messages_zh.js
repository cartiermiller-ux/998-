/*
 * Translated default messages for the jQuery validation plugin.
 * Locale: ZH (Chinese, 中文 (Zhōngwén), 汉语, 漢語)
 */
(function ($) {
	$.extend($.validator.messages, {
		required: "必选信息",
		remote: "請修正该信息",
		email: "請輸入正确格式的电子邮件",
		url: "請輸入合法的网址",
		date: "請輸入合法的日期",
		dateISO: "請輸入合法的日期 (ISO).",
		number: "請輸入合法的數字",
		digits: "只能輸入整數",
		creditcard: "請輸入合法的信用卡号",
		equalTo: "請再次輸入相同的值",
		accept: "請輸入拥有合法后缀名的字符串",
		maxlength: $.validator.format("請輸入一个长度最多是 {0} 的字符串"),
		minlength: $.validator.format("請輸入一个长度最少是 {0} 的字符串"),
		rangelength: $.validator.format("請輸入一个长度介于 {0} 和 {1} 之间的字符串"),
		range: $.validator.format("請輸入一个介于 {0} 和 {1} 之间的值"),
		max: $.validator.format("請輸入一个最大为 {0} 的值"),
		min: $.validator.format("請輸入一个最小为 {0} 的值")
	});
}(jQuery));
