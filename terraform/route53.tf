resource "aws_route53_record" "nlp_route53_record_a_fe" {
  zone_id = "Z00445592HTB2V55J8J6E"
  name    = "summarq.com"
  type    = "A"
  alias {
    name                   = aws_alb.nlp_alb_fe.dns_name
    zone_id                = aws_alb.nlp_alb_fe.zone_id
    evaluate_target_health = true
  }
}
