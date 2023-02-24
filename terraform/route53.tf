resource "aws_route53_record" "nlp_route53_record_a_fe" {
  zone_id = "Z08312501I2M1K8GK5597"
  name    = "summarq.com"
  type    = "A"
  alias {
    name                   = aws_alb.nlp_alb_fe.dns_name
    zone_id                = aws_alb.nlp_alb_fe.zone_id
    evaluate_target_health = true
  }
}
