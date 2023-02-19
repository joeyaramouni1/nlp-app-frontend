resource "aws_default_vpc" "nlp_default_vpc_fe" {
}

resource "aws_default_subnet" "nlp_default_sn1_fe" {
  availability_zone       = "us-east-1a"
}

resource "aws_default_subnet" "nlp_default_sn2_fe" {
  availability_zone       = "us-east-1b"
}

resource "aws_security_group" "nlp_service_sg_fe" {
  name = "app-nlp-service-sg-fe"
  vpc_id = aws_default_vpc.nlp_default_vpc_fe.id
  ingress {
    from_port = 0
    to_port   = 0
    protocol  = "-1"
    # Only allowing traffic in from the load balancer security group
    security_groups = [aws_security_group.nlp_lb_sg_fe.id]
  }

  egress {
    from_port   = 0 # Allowing any incoming port
    to_port     = 0 # Allowing any outgoing port
    protocol    = "-1" # Allowing any outgoing protocol 
    cidr_blocks = ["0.0.0.0/0"] # Allowing traffic out to all IP addresses
  }
}

